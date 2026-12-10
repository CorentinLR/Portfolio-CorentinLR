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

function buildLine(w, h, hold) {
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

    // Boucles placées au hasard le long de la page
    const loops = [];
    // Quelques boucles seulement, bien espacées
    let pos = hold + (mobile ? 800 : 900);
    while (pos < h - 600) {
        const r = mobile ? 35 + rand() * 20 : 70 + rand() * 40;
        loops.push({ c: pos, r, dir: rand() < 0.5 ? -1 : 1, k: 0.2 * r, span: 0.2 * r * Math.PI });
        pos += (mobile ? 1500 : 1900) + rand() * (mobile ? 700 : 900);
    }

    const pts = [];
    const STEP = 2.5;
    // La ligne entre par le bord gauche, en bas de la mini-bio, puis rejoint ses vagues
    const start = Math.max(0, hold);
    const entry = mobile ? 500 : 750;
    for (let s = start; s <= h; s += STEP) {
        let x = w / 2;
        for (const wv of waves) x += wv.amp * Math.sin((s / wv.len) * Math.PI * 2 + wv.phase);
        const e = Math.min(1, (s - start) / entry);
        const blend = e * e * (3 - 2 * e);
        x = -20 + (x + 20) * blend;
        let y = s;

        for (const lp of loops) {
            const d = s - lp.c;
            if (Math.abs(d) >= lp.span) continue;
            // θ de -π à π : la ligne fait un tour complet en avançant très peu
            const theta = d / lp.k;
            // Rayon plein au centre, qui s'efface en douceur aux extrémités (boucle ronde, sans cassure)
            const t = Math.min(1, Math.max(0, (Math.PI - Math.abs(theta)) / (Math.PI * 0.45)));
            const a = lp.r * t * t * (3 - 2 * t);
            x += lp.dir * a * Math.sin(theta);
            y = lp.c + lp.k * theta - a * (Math.cos(theta) + 1);
        }

        pts.push([x, y, s]);
    }

    // Longueur cumulée pour piloter le tracé
    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
        const dx = pts[i][0] - pts[i - 1][0];
        const dy = pts[i][1] - pts[i - 1][1];
        cum.push(cum[i - 1] + Math.hypot(dx, dy));
    }
    const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
    return { d, pts, cum, start, step: STEP, total: cum[cum.length - 1] };
}

function ScrollLine({ containerRef }) {
    const pathRef = useRef(null);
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
            setSize({ w: el.clientWidth, h: el.offsetHeight, hold });
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, [containerRef]);

    const line = useMemo(() => (size.w ? buildLine(size.w, size.h, size.hold) : null), [size]);

    useEffect(() => {
        const path = pathRef.current;
        if (!path || !line) return undefined;
        const { pts, cum, total, start, step } = line;
        path.style.strokeDasharray = `${total}`;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;

        const update = () => {
            frame = 0;
            const el = containerRef.current;
            if (!el) return;
            // La pointe de la ligne suit un repère placé aux 2/3 de l'écran
            const target = reduce ? Infinity : window.innerHeight * 0.66 - el.getBoundingClientRect().top;
            const idx = Math.max(0, Math.min(pts.length - 1, Math.floor((target - start) / step)));
            const drawn = cum[idx];
            path.style.strokeDashoffset = `${total - drawn}`;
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
    }, [line, containerRef]);

    if (!line) return null;

    return (
        <svg
            className="scroll-line"
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w} ${size.h}`}
            aria-hidden="true"
        >
            <path ref={pathRef} className="scroll-line-path" d={line.d} />
        </svg>
    );
}

export default ScrollLine;
