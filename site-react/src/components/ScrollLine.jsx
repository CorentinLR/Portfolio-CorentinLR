import React, { useEffect, useMemo, useRef, useState } from 'react';

/*
 * Ligne libre qui serpente le long du portfolio : des vagues irrégulières et des boucles,
 * dessinée au fil du défilement. Elle passe derrière le contenu (z-index négatif).
 *
 * Le tracé est calculé point par point à partir d'une « hauteur de base » s qui ne fait
 * que descendre : même quand la ligne remonte pour faire une boucle, on sait à quel
 * moment du défilement chaque point doit apparaître.
 */

const SEED = 20260;
// Demi-longueur de tracé occupée par une boucle, en rayons
const LOOP_SPAN = 1.9;

// Petit générateur pseudo-aléatoire : même tracé à chaque visite
function rng(seed) {
    let a = seed;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Premier point dont la progression atteint s (recherche dichotomique)
function findS(pts, s) {
    let lo = 0;
    let hi = pts.length - 1;
    if (!(s > pts[0][2])) return 0;
    if (s >= pts[hi][2]) return hi;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid][2] < s) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

function buildLine(w, h, hold, anchors = []) {
    const rand = rng(SEED);
    const mobile = w < 768;
    const margin = w * (mobile ? 0.04 : 0.03);

    const maxR = mobile ? 55 : 110;
    // Vagues : somme de sinusoïdes de fréquences différentes, réglée pour ne jamais
    // dépasser des bords (boucles comprises) : pas de partie écrasée contre le bord
    const room = (w / 2 - margin - maxR) * 0.75;
    const raw = [1, 0.35];
    const sum = raw.reduce((a, b) => a + b, 0);
    const waves = raw.map((k, i) => ({
        amp: (room * k) / sum,
        len: ((mobile ? 1800 : 2600) / (i * 1.4 + 1)) * (0.85 + rand() * 0.3),
        phase: rand() * Math.PI * 2,
    }));

    // Passage dans chaque image : à un endroit différent à chaque fois (hauteur, côté, inclinaison)
    // Un point de passage par image, à un endroit différent à chaque fois. Les points se suivent
    // de haut en bas avec assez d'écart pour tourner en douceur (sinon l'image est sautée).
    let prev = -Infinity;
    const gapPass = mobile ? 240 : 300;
    const pass = [];
    [...anchors].sort((p, q) => p.top - q.top).forEach((a) => {
        const lo = Math.max(a.top + a.height * 0.1, prev + gapPass);
        const hi = a.top + a.height * 0.9;
        if (lo > hi) return;
        const y = lo + (hi - lo) * rand() * 0.6;
        const x = a.left + a.width * (0.25 + rand() * 0.5);
        prev = y;
        pass.push({ top: y, bottom: y, x });
    });

    // Boucles placées au hasard le long de la page
    const loops = [];
    // Quelques boucles seulement, bien espacées
    // Zone d'approche autour des images que la ligne doit traverser
    const fade = mobile ? 260 : 280;
    const nearAnchor = (y) => pass.some((a) => y > a.top - fade && y < a.bottom + fade);
    let pos = hold + (mobile ? 800 : 900);
    while (pos < h - 600) {
        const r = mobile ? 35 + rand() * 20 : 70 + rand() * 40;
        const lp = { c: pos, r, span: LOOP_SPAN * r };
        // Pas de boucle au moment où la ligne traverse une image
        if (!nearAnchor(pos - lp.span) && !nearAnchor(pos + lp.span)) loops.push(lp);
        pos += (mobile ? 1500 : 1900) + rand() * (mobile ? 700 : 900);
    }
    // Des boucles en plus entre deux projets (au milieu du trajet de l'un à l'autre)
    pass.forEach((p, i) => {
        const q = pass[i + 1];
        if (!q || rand() < 0.3) return;
        const r = mobile ? 30 + rand() * 18 : 50 + rand() * 35;
        const span = LOOP_SPAN * r;
        const c = (p.top + q.top) / 2 + (rand() - 0.5) * 60;
        const fits = c - span > p.top + 30 && c + span < q.top - 30;
        const clash = loops.some((l) => Math.abs(l.c - c) < l.span + span + 120);
        if (fits && !clash) loops.push({ c, r, span });
    });
    loops.sort((p, q) => p.c - q.c);

    const pts = [];
    const STEP = 4;
    // La ligne entre par le bord gauche, en bas de la mini-bio, puis rejoint ses vagues
    const start = Math.max(0, hold);
    const entry = mobile ? 500 : 750;
    const waveX = (y) => waves.reduce((x, wv) => x + wv.amp * Math.sin((y / wv.len) * Math.PI * 2 + wv.phase), w / 2);

    /*
     * Points de passage : les vagues, plus le centre de chaque image à traverser.
     * La ligne est ensuite une seule courbe lisse (spline) qui passe par tous ces points :
     * aucune cassure ni « angle droit » possible.
     */
    const way = [{ y: start, x: -20 }];
    const gapWave = mobile ? 420 : 520;
    for (let y = start + entry; y < h; y += gapWave) {
        if (!nearAnchor(y)) way.push({ y, x: waveX(y) });
    }
    for (const a of pass) way.push({ y: a.top, x: a.x });
    way.push({ y: h, x: waveX(h) });
    way.sort((p, q) => p.y - q.y);
    /*
     * Courbe de Catmull-Rom « centripète » en 2D : elle passe par tous les points, sans boucle
     * parasite ni pointe, même quand deux points sont proches en hauteur mais loin en largeur.
     * Chaque point garde aussi sa « progression » s (hauteur atteinte), qui ne fait que monter.
     */
    const P = way.map((p) => [p.x, p.y]);
    P.unshift([2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]]);
    const L = P.length;
    P.push([2 * P[L - 1][0] - P[L - 2][0], 2 * P[L - 1][1] - P[L - 2][1]]);
    let reach = start;
    for (let i = 1; i < P.length - 2; i++) {
        const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
        const dist = (u, v) => Math.max(1e-3, Math.sqrt(Math.hypot(v[0] - u[0], v[1] - u[1])));
        const t1 = dist(p0, p1);
        const t2 = t1 + dist(p1, p2);
        const t3 = t2 + dist(p2, p3);
        const lerp = (u, v, ta, tb, t) => [
            ((tb - t) * u[0] + (t - ta) * v[0]) / (tb - ta),
            ((tb - t) * u[1] + (t - ta) * v[1]) / (tb - ta),
        ];
        const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / STEP));
        for (let j = i === 1 ? 0 : 1; j <= n; j++) {
            const t = t1 + ((t2 - t1) * j) / n;
            const A1 = lerp(p0, p1, 0, t1, t);
            const A2 = lerp(p1, p2, t1, t2, t);
            const A3 = lerp(p2, p3, t2, t3, t);
            const B1 = lerp(A1, A2, 0, t2, t);
            const B2 = lerp(A2, A3, t1, t3, t);
            const [x, y] = lerp(B1, B2, t1, t2, t);
            reach = Math.max(reach, y);
            pts.push([x, y, reach]);
        }
    }

    /*
     * Boucles : sur un petit morceau de la courbe, la direction de la ligne fait un tour complet
     * (montée et descente progressives de la rotation). La boucle est ainsi parfaitement ronde
     * et se raccorde sans aucune cassure au reste du tracé.
     */
    const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const heading = (i) => {
        const p = pts[Math.max(0, i - 1)];
        const q = pts[Math.min(pts.length - 1, i + 1)];
        return Math.atan2(q[1] - p[1], q[0] - p[0]);
    };
    for (const lp of loops) {
        const i0 = findS(pts, lp.c - lp.span);
        const i1 = findS(pts, lp.c + lp.span);
        if (i0 < 2 || i1 > pts.length - 3 || i1 - i0 < 4) continue;
        // Assez de points pour une boucle bien ronde
        const n = Math.ceil((lp.r * 9.5) / 3);
        const P0 = pts[i0];
        const P1 = pts[i1];
        const h0 = heading(i0);
        let dh = heading(i1) - h0;
        dh = Math.atan2(Math.sin(dh), Math.cos(dh));
        // La boucle se fait du côté du centre de la page (jamais contre un bord)
        const dir = (P0[0] + P1[0]) / 2 > w / 2 ? 1 : -1;
        const turn = (u) => h0 + dh * u + dir * Math.PI * 2 * ease(u);
        // Forme à l'échelle 1, puis mise à la taille du morceau remplacé
        const unit = [[0, 0]];
        for (let i = 1; i <= n; i++) {
            const t = turn((i - 0.5) / n);
            const [ux, uy] = unit[i - 1];
            unit.push([ux + Math.cos(t), uy + Math.sin(t)]);
        }
        const [ex, ey] = unit[n];
        const scale = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) / (Math.hypot(ex, ey) || 1);
        const loop = [];
        for (let i = 1; i < n; i++) {
            const u = i / n;
            // Petite correction répartie en douceur pour retomber exactement sur la suite du tracé
            const c = u * u * (3 - 2 * u);
            const x = P0[0] + unit[i][0] * scale + (P1[0] - P0[0] - ex * scale) * c;
            const y = P0[1] + unit[i][1] * scale + (P1[1] - P0[1] - ey * scale) * c;
            loop.push([x, y, P0[2] + (P1[2] - P0[2]) * u]);
        }
        pts.splice(i0 + 1, i1 - i0 - 1, ...loop);
    }

    // Longueur cumulée pour piloter le tracé
    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
        const dx = pts[i][0] - pts[i - 1][0];
        const dy = pts[i][1] - pts[i - 1][1];
        cum.push(cum[i - 1] + Math.hypot(dx, dy));
    }
    // Découpage en tronçons : au défilement, seul le tronçon en cours est redessiné
    // (sinon le navigateur repeint toute la ligne, haute de plusieurs milliers de pixels)
    const CHUNK = 240;
    const chunks = [];
    for (let i = 0; i < pts.length - 1; i += CHUNK) {
        const part = pts.slice(i, Math.min(pts.length, i + CHUNK + 1));
        const from = cum[i];
        const len = cum[Math.min(pts.length - 1, i + CHUNK)] - from;
        chunks.push({ d: 'M' + part.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L'), from, len });
    }
    return { chunks, pts, cum, total: cum[cum.length - 1] };
}

function ScrollLine({ containerRef }) {
    const groupRef = useRef(null);
    const [size, setSize] = useState({ w: 0, h: 0 });

    // Taille du conteneur (le tracé est recalculé quand la page change de taille)
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return undefined;
        const ro = new ResizeObserver(() => {
            // Point de départ : bord gauche, juste au-dessus du bas de la mini-bio
            const bio = document.getElementById('mini_bio');
            const hold = bio ? bio.getBoundingClientRect().bottom - el.getBoundingClientRect().top - 90 : 600;
            // offsetHeight et pas scrollHeight : ce dernier compte la ligne elle-même,
            // qui garderait alors l'ancienne hauteur et laisserait du vide en bas de page
            // Images que la ligne traverse (positions sans la parallaxe : offsetTop ignore les transformations)
            const anchors = [...el.querySelectorAll('[data-line-anchor]')].map((a) => {
                let top = 0;
                let left = 0;
                let n = a;
                while (n && n !== el) {
                    top += n.offsetTop;
                    left += n.offsetLeft;
                    n = n.offsetParent;
                }
                return { top, left, width: a.offsetWidth, height: a.offsetHeight };
            });
            // Position de la zone dans la page, pour ne rien mesurer pendant le défilement
            const docTop = el.getBoundingClientRect().top + window.scrollY;
            setSize({ w: el.clientWidth, h: el.offsetHeight, hold, anchors, docTop });
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, [containerRef]);

    const line = useMemo(() => (size.w ? buildLine(size.w, size.h, size.hold, size.anchors) : null), [size]);

    useEffect(() => {
        const group = groupRef.current;
        if (!group || !line) return undefined;
        const { pts, cum, chunks } = line;
        const paths = [...group.children];
        const last = chunks.map(() => -1);
        paths.forEach((p, i) => {
            p.style.strokeDasharray = `${chunks[i].len + 1}`;
        });

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;

        const update = () => {
            frame = 0;
            // La pointe de la ligne suit un repère placé aux 2/3 de l'écran
            const target = reduce ? Infinity : window.innerHeight * 0.66 + window.scrollY - size.docTop;
            const idx = Math.max(0, findS(pts, target) - 1);
            const drawn = cum[idx];
            chunks.forEach((c, i) => {
                const off = Math.round(Math.min(c.len + 1, Math.max(0, c.len + 1 - (drawn - c.from))));
                // On ne touche qu'aux tronçons qui changent
                if (off !== last[i]) {
                    last[i] = off;
                    paths[i].style.strokeDashoffset = `${off}`;
                }
            });
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(frame);
        };
    }, [line, size.docTop]);

    if (!line) return null;

    return (
        <svg
            className="scroll-line"
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w} ${size.h}`}
            aria-hidden="true"
        >
            <g ref={groupRef}>
                {line.chunks.map((c, i) => (
                    <path key={i} className="scroll-line-path" d={c.d} />
                ))}
            </g>
        </svg>
    );
}

export default ScrollLine;
