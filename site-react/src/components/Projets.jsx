import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const BASE = import.meta.env.BASE_URL;

/*
 * Sélection affichée sur l'accueil, en deux colonnes décalées : chaque visuel est révélé par un
 * cercle qui s'ouvre quand il arrive à l'écran, puis son titre monte lettre par lettre en dessous.
 * ratio : format du cadre (largeur / hauteur) · size : largeur dans sa colonne
 * boost : éclaircit les visuels qui n'existent qu'en version assombrie
 */
const PROJECTS = [
    {
        id: 'card_interviews',
        page: 'interviews',
        img: 'image/interviews-modified.webp',
        boost: true,
        ratio: '16 / 9',
        size: 'lg',
        title: 'Interviews',
        category: 'Audiovisuel',
        roles: ['Prise de son', 'Éclairage', 'Montage'],
    },
    {
        id: 'card_awf_audit',
        page: 'audit-alwest-fest',
        img: 'image/AWF_Background-modified.webp',
        boost: true,
        ratio: '4 / 3',
        size: 'md',
        title: "Audit A l'West Fest",
        category: 'Communication',
        roles: ['Audit', 'Stratégie marketing'],
    },
    {
        id: 'card_diorama',
        page: 'diorama-3d',
        img: 'image/diorama_3D-modified.webp',
        boost: true,
        ratio: '1 / 1',
        size: 'md',
        title: 'Blender (Diorama 3D)',
        category: 'Création 3D',
        roles: ['Modélisation', 'Rendu'],
    },
    {
        id: 'card_festival',
        page: 'affiche-alwest-fest',
        img: 'image/Affiche_SAE103.webp',
        ratio: '4 / 5',
        size: 'lg',
        title: "Affiche A l'West Fest",
        category: 'Graphisme',
        roles: ['Affiche', 'Typographie'],
    },
    {
        id: 'card_sport2050',
        page: 'article-sport-2050',
        img: "image/Capture d'écran 2026-03-19 1835498-modified.webp",
        boost: true,
        ratio: '16 / 9',
        size: 'lg',
        title: 'Article Sport 2050',
        category: 'Écriture',
        roles: ['Rédaction', 'Prospective'],
    },
];

const EASE = [0.22, 1, 0.36, 1];
const DURATION = 800; // durée de la révélation d'une image (ms)

// Petit générateur pseudo-aléatoire : chaque image garde la même forme de coulée
function rng(seed) {
    let a = seed;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}


/*
 * Rideau qui recouvre l'image puis glisse vers le bas pour la révéler (comme une coulée).
 * Coordonnées en % de la hauteur de l'image : le rideau fait 140 % de haut.
 *   - en haut, une bande bleue (couleur de la ligne) au bord en gouttes irrégulières ;
 *   - dessous, la couleur du fond de page, qui cache l'image.
 * La forme est fixe : seul un déplacement est animé (géré par la carte graphique, très fluide).
 */
function curtainPaths(seed) {
    const rand = rng(seed);
    const n = 9;
    const edge = (base, amp) => Array.from({ length: n }, (_, i) => [(i / (n - 1)) * 100, base + rand() * amp]);
    const smooth = (pts) => {
        let d = '';
        for (let i = 1; i < pts.length; i++) {
            const [x0, y0] = pts[i - 1];
            const [x1, y1] = pts[i];
            const mx = (x1 - x0) / 2;
            d += ` C${(x0 + mx).toFixed(2)} ${y0.toFixed(2)} ${(x1 - mx).toFixed(2)} ${y1.toFixed(2)} ${x1} ${y1.toFixed(2)}`;
        }
        return d;
    };
    // Haut du rideau = bas de l'image déjà révélée : les gouttes sont les creux de ce bord
    const pt = edge(4, 8); // bord de la bande bleue
    const ct = edge(16, 12); // bord du fond qui cache l'image
    const reverse = (pts) => [...pts].reverse();
    const paint = `M0 ${pt[0][1].toFixed(2)}${smooth(pt)} L100 ${ct[n - 1][1].toFixed(2)}${smooth(reverse(ct))} Z`;
    const cover = `M0 ${ct[0][1].toFixed(2)}${smooth(ct)} L100 140 L0 140 Z`;
    return { paint, cover };
}

function Work({ project, index, speed }) {
    const ref = useRef(null);
    const figRef = useRef(null);
    const curtainRef = useRef(null);
    const imgRef = useRef(null);
    const reduce = useReducedMotion();
    // Le titre apparaît quand l'image est presque entièrement révélée
    const [shown, setShown] = useState(false);

    const shapes = useMemo(() => curtainPaths(index * 977 + 13), [index]);

    // Quand la pointe de la ligne (aux 2/3 de l'écran) atteint le haut de l'image, le rideau
    // glisse une seule fois jusqu'au bout, puis l'image reste affichée.
    // IntersectionObserver : pas de calcul à chaque défilement ; animations natives (Web Animations),
    // jouées par la carte graphique même si la page est occupée.
    useEffect(() => {
        const fig = figRef.current;
        const curtain = curtainRef.current;
        const img = imgRef.current;
        if (!fig || !curtain) return undefined;
        let timer = 0;
        const reveal = () => {
            fig.classList.add('is-revealed');
            if (reduce) {
                curtain.style.transform = 'translateY(92%)';
                setShown(true);
                return;
            }
            const opts = { duration: DURATION, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' };
            curtain.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(92%)' }], opts);
            img?.animate([{ transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { ...opts, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
            timer = window.setTimeout(() => setShown(true), DURATION * 0.5);
        };
        const io = new IntersectionObserver(
            ([entry]) => {
                // Déclenché quand le haut de l'image passe la ligne des 2/3 de l'écran (ou est déjà au-dessus)
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    io.disconnect();
                    reveal();
                }
            },
            { rootMargin: '0px 0px -34% 0px' }
        );
        io.observe(fig);
        return () => {
            io.disconnect();
            window.clearTimeout(timer);
        };
    }, [reduce]);

    // Parallaxe : chaque colonne glisse à sa propre vitesse pendant le défilement
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [70 * speed, -70 * speed]);

    const p = project;

    return (
        <motion.article
            ref={ref}
            className={`work work-${p.size}`}
            style={reduce ? { order: index } : { y, order: index }}
            initial="hidden"
            animate={shown ? 'shown' : 'hidden'}
        >
            <Link id={p.id} className="work-link" to={`/projets/${p.page}`}>
                <figure ref={figRef} className="work-figure" style={{ aspectRatio: p.ratio }} data-line-anchor>
                    <img
                        ref={imgRef}
                        src={BASE + p.img}
                        alt=""
                        decoding="async"
                        className={p.boost ? 'is-boosted' : ''}
                    />
                    {/* Rideau : bande bleue + fond de page, qui glisse vers le bas */}
                    <svg ref={curtainRef} className="work-curtain" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
                        <path className="work-curtain-paint" d={shapes.paint} />
                        <path className="work-curtain-cover" d={shapes.cover} />
                    </svg>
                    <span className="work-open" aria-hidden="true">
                        <i className="fa-solid fa-arrow-right"></i>
                    </span>
                </figure>

                <h3 className="work-title" aria-label={p.title}>
                    <span className="work-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <motion.span
                        className="work-title-text"
                        aria-hidden="true"
                        variants={{ shown: { transition: { staggerChildren: 0.018, delayChildren: 0.1 } } }}
                    >
                        {/* Mot par mot, pour qu'un titre ne se coupe jamais au milieu d'un mot */}
                        {p.title.split(' ').map((word, w) => (
                            <span className="work-word" key={w}>
                                {[...word].map((ch, i) => (
                                    <span className="work-char-mask" key={i}>
                                        <motion.span
                                            className="work-char"
                                            variants={{
                                                hidden: { y: '110%' },
                                                shown: { y: '0%', transition: { duration: 0.7, ease: EASE } },
                                            }}
                                        >
                                            {ch}
                                        </motion.span>
                                    </span>
                                ))}
                            </span>
                        ))}
                    </motion.span>
                </h3>

                <motion.p
                    className="work-meta"
                    variants={{
                        hidden: { opacity: 0, y: 10 },
                        shown: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.35, ease: EASE } },
                    }}
                >
                    <span className="work-cat">{p.category}</span>
                    {p.roles.map((r) => (
                        <span key={r}> · {r}</span>
                    ))}
                </motion.p>
            </Link>
        </motion.article>
    );
}

function Projets() {
    // Deux colonnes décalées : projets impairs à gauche, pairs à droite
    const left = PROJECTS.map((p, i) => [p, i]).filter(([, i]) => i % 2 === 0);
    const right = PROJECTS.map((p, i) => [p, i]).filter(([, i]) => i % 2 === 1);

    return (
        <>
            <div className="container-fluid" id="projets_experiences">
                {/* Même titre que la section Compétences */}
                <header className="sk-head is-ruled">
                    <motion.h2
                        className="sk-title"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Réalisations<span className="sk-dot">.</span>
                    </motion.h2>
                    <motion.p
                        className="sk-intro"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Une sélection de mes projets, de la communication au web, en passant par la vidéo et la 3D.
                    </motion.p>
                </header>

                <div className="works-grid">
                    <div className="works-col works-col-left">
                        {left.map(([p, i]) => (
                            <Work key={p.id} project={p} index={i} speed={0.6} />
                        ))}
                    </div>
                    <div className="works-col works-col-right">
                        {right.map(([p, i]) => (
                            <Work key={p.id} project={p} index={i} speed={1.3} />
                        ))}
                    </div>
                </div>

                <div className="see-more-container">
                    <Link to="/projets" className="btn-see-more">
                        <span>VOIR TOUTES MES RÉALISATIONS</span>
                        <i className="fa-solid fa-arrow-right-long"></i>
                    </Link>
                </div>
            </div>

        </>
    );
}

export default Projets;
