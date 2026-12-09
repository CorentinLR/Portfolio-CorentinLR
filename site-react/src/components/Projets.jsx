import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import Marquee from './Marquee';

const BASE = import.meta.env.BASE_URL;

/*
 * Sélection affichée sur l'accueil. Les ids card_film / card_arches sont visés par les liens du hero.
 * preview : ce qui s'affiche en grand sous la souris
 *   - { type: 'image', src, ratio }  → affiche, visuel… (ratio = largeur / hauteur)
 *   - { type: 'site', src }          → page d'accueil du site, affichée en direct
 * boost : éclaircit les visuels qui n'existent qu'en version assombrie
 */
const PROJECTS = [
    {
        id: 'card_film',
        modalId: '#modalFilm',
        thumb: 'image/la_derniere_presence-modified.webp',
        preview: { type: 'image', src: 'image/la_derniere_presence-modified.webp', ratio: 862 / 484, boost: true },
        title: 'La Dernière Présence',
        category: 'Audiovisuel',
        roles: ['Réalisation', 'Tournage', 'Montage'],
    },
    {
        id: 'card_begreen',
        modalId: '#modalBeGreen',
        thumb: 'image/affiche_ODD15-modified.webp',
        preview: { type: 'image', src: 'image/affiche_ODD15.webp', ratio: 1838 / 2600 },
        title: 'Be Green',
        category: 'Gestion de projet',
        roles: ['Direction artistique', 'Agile'],
    },
    {
        id: 'card_arches',
        modalId: '#modalArches',
        thumb: 'image/Arches-modified.webp',
        preview: { type: 'image', src: 'image/Arches-modified.webp', ratio: 1, boost: true },
        title: 'Arches Papers',
        category: 'Communication',
        roles: ['Audit', 'Stratégie de marque'],
    },
    {
        id: 'card_festival',
        href: 'image/Affiche_SAE103.webp',
        thumb: 'image/Affiche_SAE103_mod_thumb.webp',
        preview: { type: 'image', src: 'image/Affiche_SAE103.webp', ratio: 1838 / 2600 },
        title: "A l'West Fest",
        category: 'Graphisme',
        roles: ['Affiche', 'Typographie'],
    },
    {
        id: 'card_pokemon',
        href: 'projects/pokemon/index.html',
        thumb: 'image/site_pokemon_accueil-modified.webp',
        preview: { type: 'site', src: 'projects/pokemon/index.html' },
        title: 'Pokédex',
        category: 'Développement web',
        roles: ['JavaScript', 'API'],
    },
];

const MARQUEE = ['Audiovisuel', 'Graphisme', 'Communication', 'Web', 'Direction artistique', 'Montage'];

// Taille de l'aperçu flottant : les affiches sont hautes, les visuels paysage sont larges
const previewSize = ({ type, ratio }) => {
    if (type === 'site') return { w: 480, h: 300 };
    if (ratio < 1) return { w: 300, h: Math.round(300 / ratio) };
    if (ratio === 1) return { w: 340, h: 340 };
    return { w: 460, h: Math.round(460 / ratio) };
};

function Projets() {
    const [active, setActive] = useState(-1);
    const [enabled, setEnabled] = useState(false); // souris disponible
    const [warm, setWarm] = useState(false); // visuels HD chargés quand la liste approche de l'écran
    const [siteLoaded, setSiteLoaded] = useState(false); // l'aperçu du site n'est chargé qu'au premier survol
    const listRef = useRef(null);
    const floatRef = useRef(null);
    const [placed, setPlaced] = useState(false); // l'aperçu a déjà reçu une position de souris

    useEffect(() => {
        const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
        const update = () => setEnabled(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    // Précharge les visuels HD quand la liste arrive près de l'écran (pas au chargement de la page)
    useEffect(() => {
        const list = listRef.current;
        if (!enabled || !list || warm) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setWarm(true);
                    io.disconnect();
                }
            },
            { rootMargin: '400px 0px' }
        );
        io.observe(list);
        return () => io.disconnect();
    }, [enabled, warm]);

    // L'aperçu suit la souris avec un peu d'inertie et s'incline selon la vitesse
    useEffect(() => {
        const list = listRef.current;
        const float = floatRef.current;
        if (!enabled || !list || !float) return;

        const target = { x: 0, y: 0 };
        const pos = { x: 0, y: 0 };
        let raf = 0;
        let running = false;

        const tick = () => {
            const dx = target.x - pos.x;
            pos.x += dx * 0.16;
            pos.y += (target.y - pos.y) * 0.16;
            const tilt = Math.max(-12, Math.min(12, dx * 0.08));

            // L'aperçu se place À CÔTÉ de la souris (jamais dessous) pour qu'on la voie toujours :
            // à droite par défaut, à gauche si on est trop près du bord droit de l'écran.
            const w = float.offsetWidth;
            const h = float.offsetHeight;
            const gap = 28;
            let x = pos.x + gap;
            if (x + w > window.innerWidth - 12) x = pos.x - gap - w;
            const y = Math.max(12, Math.min(window.innerHeight - h - 12, pos.y - h / 2));
            float.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
            if (Math.abs(dx) > 0.3 || Math.abs(target.y - pos.y) > 0.3) {
                raf = requestAnimationFrame(tick);
            } else {
                running = false;
            }
        };

        // Dernière position connue de la souris (toute la page)
        let last = null;
        const track = (e) => {
            if (e.pointerType === 'mouse') last = { x: e.clientX, y: e.clientY };
        };

        const move = (e) => {
            if (e.pointerType !== 'mouse') return;
            // On ne réagit qu'à un VRAI mouvement de souris : faire défiler la page (molette, pavé
            // tactile) sous une souris immobile ne doit pas ouvrir l'aperçu.
            const moved = last
                ? e.clientX !== last.x || e.clientY !== last.y
                : e.movementX !== 0 || e.movementY !== 0;
            if (!moved) return;

            const row = e.target.closest('.works-row');
            const index = row ? [...list.querySelectorAll('.works-row')].indexOf(row) : -1;
            if (index < 0) return;
            setActive(index);
            if (PROJECTS[index].preview.type === 'site') setSiteLoaded(true);

            target.x = e.clientX;
            target.y = e.clientY;
            setPlaced(true);
            if (!float.classList.contains('is-visible')) {
                // Première apparition : on part directement de la souris
                pos.x = target.x;
                pos.y = target.y;
            }
            if (!running) {
                running = true;
                raf = requestAnimationFrame(tick);
            }
        };
        const leave = () => setActive(-1);
        // Pendant un défilement, l'aperçu se cache ; il revient dès que la souris bouge
        const onScroll = () => setActive(-1);

        list.addEventListener('pointermove', move);
        list.addEventListener('pointerleave', leave);
        window.addEventListener('pointermove', track, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            list.removeEventListener('pointermove', move);
            list.removeEventListener('pointerleave', leave);
            window.removeEventListener('pointermove', track);
            window.removeEventListener('scroll', onScroll);
        };
    }, [enabled]);

    const activate = (i) => {
        setActive(i);
        if (PROJECTS[i].preview.type === 'site') setSiteLoaded(true);
    };

    const current = active >= 0 ? PROJECTS[active] : null;
    const size = current ? previewSize(current.preview) : { w: 300, h: 300 };

    return (
        <>
            <div className="container-fluid" id="projets_experiences">
                <div className="section-header">
                    <div className="section-tag">
                        <span className="section-tag-num">02</span>
                        <span className="section-tag-sep">//</span>
                        <span className="section-tag-name">TRAVAUX SÉLECTIONNÉS</span>
                    </div>
                    <h1 className="section-main-title" id="titre_projets">MES RÉALISATIONS</h1>
                    <p className="section-description">
                        Une sélection de projets entre image, print et digital.
                    </p>
                </div>

                {/* Bandeau défilant des disciplines */}
                <Marquee words={MARQUEE} />

                <div className="works">
                    <ol className={`works-list ${enabled ? 'has-preview' : ''}`} ref={listRef}>
                        {PROJECTS.map((p, i) => {
                            const linkProps = p.modalId
                                ? { href: `#${p.id}`, 'data-bs-toggle': 'modal', 'data-bs-target': p.modalId }
                                : { href: BASE + p.href, target: '_blank', rel: 'noopener noreferrer' };
                            return (
                                <li key={p.id}>
                                    <a
                                        id={p.id}
                                        className={`works-row ${i === active ? 'is-active' : ''}`}
                                        onFocus={() => activate(i)}
                                        onBlur={() => setActive(-1)}
                                        onClick={(e) => p.modalId && e.preventDefault()}
                                        {...linkProps}
                                    >
                                        <span className="works-num">{String(i + 1).padStart(2, '0')}</span>

                                        <img
                                            className="works-thumb"
                                            src={BASE + p.thumb}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />

                                        <span className="works-text">
                                            <span className="works-title">
                                                <i className="fa-solid fa-arrow-right works-arrow" aria-hidden="true"></i>
                                                {p.title}
                                            </span>
                                            <span className="works-meta">
                                                <span className="works-cat">{p.category}</span>
                                                {p.roles.map((r) => (
                                                    <span key={r}> · {r}</span>
                                                ))}
                                            </span>
                                        </span>

                                        <i
                                            className={`fa-solid ${p.modalId ? 'fa-plus' : 'fa-arrow-up-right-from-square'} works-open`}
                                            aria-hidden="true"
                                        ></i>
                                    </a>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <div className="see-more-container">
                    <Link to="/projets" className="btn-see-more">
                        <span>VOIR TOUTES MES RÉALISATIONS</span>
                        <i className="fa-solid fa-arrow-right-long"></i>
                    </Link>
                </div>
            </div>

            {/* Aperçu flottant sous la souris (ordinateur uniquement) */}
            {enabled && createPortal(
                <div
                    ref={floatRef}
                    className={`works-float ${current && placed ? 'is-visible' : ''}`}
                    style={{ width: size.w, height: size.h }}
                    aria-hidden="true"
                >
                    {PROJECTS.map((p, i) => {
                        const on = i === active;
                        if (p.preview.type === 'site') {
                            return (
                                <div key={p.id} className={`works-float-item works-float-site ${on ? 'is-active' : ''}`}>
                                    <div className="works-float-bar">
                                        <span></span><span></span><span></span>
                                        <em>{p.title}</em>
                                    </div>
                                    {siteLoaded && (
                                        <iframe
                                            src={BASE + p.preview.src}
                                            title={`Aperçu du site ${p.title}`}
                                            tabIndex={-1}
                                        />
                                    )}
                                </div>
                            );
                        }
                        if (!warm && !on) return null;
                        return (
                            <img
                                key={p.id}
                                src={BASE + p.preview.src}
                                alt=""
                                decoding="async"
                                className={`works-float-item ${on ? 'is-active' : ''} ${p.preview.boost ? 'is-boosted' : ''}`}
                            />
                        );
                    })}
                    <span className="works-float-label">
                        {current?.modalId ? 'Voir le projet' : 'Ouvrir'}
                        <i className="fa-solid fa-arrow-right"></i>
                    </span>
                </div>,
                document.body
            )}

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
