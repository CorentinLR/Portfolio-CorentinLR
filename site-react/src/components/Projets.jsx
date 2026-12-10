import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Marquee from './Marquee';

const BASE = import.meta.env.BASE_URL;

/*
 * Sélection affichée sur l'accueil, en deux colonnes décalées : chaque visuel est révélé par un
 * cercle qui s'ouvre quand il arrive à l'écran, puis son titre monte lettre par lettre en dessous.
 * ratio : format du cadre (largeur / hauteur) · size : largeur dans sa colonne
 * boost : éclaircit les visuels qui n'existent qu'en version assombrie
 */
const PROJECTS = [
    {
        id: 'card_film',
        modalId: '#modalFilm',
        img: 'image/la_derniere_presence-modified.webp',
        boost: true,
        ratio: '4 / 3',
        size: 'lg',
        title: 'La Dernière Présence',
        category: 'Audiovisuel',
        roles: ['Réalisation', 'Tournage', 'Montage'],
    },
    {
        id: 'card_begreen',
        modalId: '#modalBeGreen',
        img: 'image/affiche_ODD15.webp',
        ratio: '4 / 5',
        size: 'md',
        title: 'Be Green',
        category: 'Gestion de projet',
        roles: ['Direction artistique', 'Agile'],
    },
    {
        id: 'card_arches',
        modalId: '#modalArches',
        img: 'image/Arches-modified.webp',
        boost: true,
        ratio: '1 / 1',
        size: 'md',
        title: 'Arches Papers',
        category: 'Communication',
        roles: ['Audit', 'Stratégie de marque'],
    },
    {
        id: 'card_festival',
        href: 'image/Affiche_SAE103.webp',
        img: 'image/Affiche_SAE103.webp',
        ratio: '4 / 5',
        size: 'lg',
        title: "A l'West Fest",
        category: 'Graphisme',
        roles: ['Affiche', 'Typographie'],
    },
    {
        id: 'card_pokemon',
        href: 'projects/pokemon/index.html',
        img: 'image/site_pokemon_accueil-modified.webp',
        boost: true,
        ratio: '4 / 3',
        size: 'lg',
        title: 'Pokédex',
        category: 'Développement web',
        roles: ['JavaScript', 'API'],
    },
];

const MARQUEE = ['Audiovisuel', 'Graphisme', 'Communication', 'Web', 'Direction artistique', 'Montage'];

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
    const linkProps = p.modalId
        ? { href: `#${p.id}`, 'data-bs-toggle': 'modal', 'data-bs-target': p.modalId, onClick: (e) => e.preventDefault() }
        : { href: BASE + p.href, target: '_blank', rel: 'noopener noreferrer' };

    return (
        <motion.article
            ref={ref}
            className={`work work-${p.size}`}
            style={reduce ? { order: index } : { y, order: index }}
            initial="hidden"
            animate={shown ? 'shown' : 'hidden'}
        >
            <a id={p.id} className="work-link" {...linkProps}>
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
                        <i className={`fa-solid ${p.modalId ? 'fa-plus' : 'fa-arrow-up-right-from-square'}`}></i>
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
            </a>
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
                {/* Bandeau défilant des disciplines */}
                <Marquee words={MARQUEE} />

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

            {createPortal(
                <>
                    {/* Modal Arches */}
                    <div className="modal fade" id="modalArches">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content">

                                <div className="modal-header">
                                    <h4 className="modal-title">Audit Arches Papers</h4>
                                    <button type="button" className="btn-close-custom" data-bs-dismiss="modal">
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                </div>

                                <div className="modal-body">
                                    <h5>Le Concept</h5>
                                    <p>
                                        Analyse stratégique de l'image de marque de l'entreprise Arches Papers.
                                        Étude de la communication existante et propositions d'amélioration pour les supports print et digitaux.
                                    </p>

                                    <h5>Compétences & Outils</h5>
                                    <div className="d-flex flex-wrap">
                                        <span className="tech-tag">Audit Stratégique</span>
                                        <span className="tech-tag">Communication</span>
                                        <span className="tech-tag">Marketing</span>
                                        <span className="tech-tag">Analyse</span>
                                    </div>

                                    <div className="text-center d-flex flex-wrap justify-content-center gap-2">
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Doc_ArchesPapers.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Ouvrir le document <i className="fa-solid fa-file-pdf ms-2"></i>
                                        </a>
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Diapo_ArchesPapers.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Voir le diaporama <i className="fa-solid fa-file-powerpoint ms-2"></i>
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Modal Film */}
                    <div className="modal fade" id="modalFilm">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content">

                                <div className="modal-header">
                                    <h4 className="modal-title">La Dernière Présence</h4>
                                    <button type="button" className="btn-close-custom" data-bs-dismiss="modal">
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                </div>

                                <div className="modal-body">
                                    <h5>Le Pitch</h5>
                                    <p>
                                        Court métrage étudiant réalisé de A à Z : scénarisation, tournage au Sony A7 III, montage et colorimétrie sous DaVinci Resolve. Narration visuelle atmosphérique sans dialogue.
                                    </p>

                                    <h5>Compétences</h5>
                                    <div className="d-flex flex-wrap">
                                        <span className="tech-tag">Scénarisation</span>
                                        <span className="tech-tag">Réalisation</span>
                                        <span className="tech-tag">DaVinci Resolve</span>
                                        <span className="tech-tag">Montage & Vidéo</span>
                                    </div>

                                    <div className="text-center">
                                        <a href="https://youtu.be/kK0-WsOrHQs" target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Regarder la vidéo <i className="fa-solid fa-play ms-2"></i>
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Modal Be Green */}
                    <div className="modal fade" id="modalBeGreen">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content">

                                <div className="modal-header">
                                    <h4 className="modal-title">Be Green</h4>
                                    <button type="button" className="btn-close-custom" data-bs-dismiss="modal">
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                </div>

                                <div className="modal-body">
                                    <h5>Le Concept</h5>
                                    <p>
                                        Campagne de sensibilisation à l'éco-conception (ODD 15).
                                        Projet mené en agence avec cahier des charges, gestion de projet agile (Scrum) et création de supports de communication durables.
                                    </p>

                                    <h5>Compétences & Outils</h5>
                                    <div className="d-flex flex-wrap">
                                        <span className="tech-tag">Eco-conception</span>
                                        <span className="tech-tag">Gestion de Projet</span>
                                        <span className="tech-tag">Agile (Scrum)</span>
                                        <span className="tech-tag">Design Durable</span>
                                    </div>

                                    <div className="text-center d-flex flex-wrap justify-content-center gap-2">
                                        <a href={import.meta.env.BASE_URL + "image/affiche_ODD15.webp"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Voir l'affiche <i className="fa-solid fa-image ms-2"></i>
                                        </a>
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Cahier_des_charges.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Cahier des charges <i className="fa-solid fa-file-invoice ms-2"></i>
                                        </a>
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Resume_projet.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Résumé du projet <i className="fa-solid fa-file-lines ms-2"></i>
                                        </a>
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Fiche_etat-des-lieux.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Fiche état des lieux <i className="fa-solid fa-clipboard-list ms-2"></i>
                                        </a>
                                        <a href={import.meta.env.BASE_URL + "image/pdf/Fiche_idee.pdf"} target="_blank" rel="noopener noreferrer" className="btn-modal-action">
                                            Fiche idée <i className="fa-solid fa-lightbulb ms-2"></i>
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </>, document.body
            )}
        </>
    );
}

export default Projets;
