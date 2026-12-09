import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Émoji Pyramide stylisé (car non présent officiellement dans le standard Unicode)
const PyramidIcon = () => (
    <svg
        viewBox="0 0 36 36"
        width="1em"
        height="1em"
        style={{ display: 'inline-block', verticalAlign: '-0.12em' }}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="pyrSun" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="pyrShadow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id="pyrGround" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.3" />
            </linearGradient>
        </defs>
        <ellipse cx="18" cy="30" rx="16" ry="4" fill="url(#pyrGround)" />
        <polygon points="26,16 33,28 23,28" fill="#B45309" opacity="0.75" />
        <polygon points="26,16 23,28 19,28" fill="#FBBF24" opacity="0.85" />
        <polygon points="15,6 3,29 17,31" fill="url(#pyrSun)" />
        <polygon points="15,6 17,31 29,27" fill="url(#pyrShadow)" />
        <line x1="7" y1="21" x2="16" y2="23" stroke="#FBBF24" strokeWidth="0.8" opacity="0.6" />
        <line x1="16" y1="23" x2="25" y2="20" stroke="#78350F" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="15" x2="16" y2="16.5" stroke="#FDE68A" strokeWidth="0.8" opacity="0.7" />
        <line x1="16" y1="16.5" x2="22" y2="14.5" stroke="#78350F" strokeWidth="0.8" opacity="0.5" />
        <polygon points="15,6 13,10 16,10.5 17.5,9.5" fill="#FEF08A" />
    </svg>
);

// Émoji Cube 3D isométrique (représentation fidèle pour la modélisation / Blender)
const Cube3DIcon = () => (
    <svg
        viewBox="0 0 36 36"
        width="1em"
        height="1em"
        style={{ display: 'inline-block', verticalAlign: '-0.12em' }}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
            <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
        </defs>
        <polygon points="18,3 32,11 18,19 4,11" fill="url(#cubeTop)" />
        <polygon points="4,11 18,19 18,33 4,25" fill="url(#cubeLeft)" />
        <polygon points="18,19 32,11 32,25 18,33" fill="url(#cubeRight)" />
        <line x1="18" y1="3" x2="32" y2="11" stroke="#DBEAFE" strokeWidth="0.8" opacity="0.8" />
        <line x1="18" y1="3" x2="4" y2="11" stroke="#DBEAFE" strokeWidth="0.8" opacity="0.8" />
        <line x1="18" y1="3" x2="18" y2="19" stroke="#BFDBFE" strokeWidth="0.8" opacity="0.9" />
        <line x1="4" y1="11" x2="18" y2="19" stroke="#93C5FD" strokeWidth="0.7" opacity="0.7" />
        <line x1="32" y1="11" x2="18" y2="19" stroke="#60A5FA" strokeWidth="0.7" opacity="0.7" />
    </svg>
);

const RANDOM_EMOJIS = [
    { id: 'design', emoji: '🎨', label: 'Graphisme', angle: -140, distance: 215, size: '2.5rem', rot: -14, delay: '0.03s', dur: '3.2s' },
    { id: 'music', emoji: '🎧', label: 'Musique', angle: -170, distance: 225, size: '2.3rem', rot: -12, delay: '0.09s', dur: '3.3s' },
    { id: 'egypt', emoji: <PyramidIcon />, label: 'Egypte', angle: 165, distance: 245, size: '2.4rem', rot: 8, delay: '0.14s', dur: '3.8s' },
    { id: 'web', emoji: '🌐', label: 'Web & Réseau', angle: 140, distance: 220, size: '2.2rem', rot: -10, delay: '0.08s', dur: '4.1s' },
    { id: 'draw', emoji: '🖌️', label: 'Illustration', angle: 115, distance: 210, size: '2.2rem', rot: -15, delay: '0.05s', dur: '2.8s' },
    { id: 'ruler', emoji: '📐', label: 'Design UI', angle: 90, distance: 235, size: '2.0rem', rot: 15, delay: '0.12s', dur: '3.1s' },
    { id: '3d', emoji: <Cube3DIcon />, label: '3D & Rendu', angle: 65, distance: 225, size: '2.5rem', rot: 16, delay: '0.11s', dur: '3.7s' },
    { id: 'cam', emoji: '🎥', label: 'Tournage', angle: 38, distance: 240, size: '2.1rem', rot: -8, delay: '0.07s', dur: '3.3s' },
    { id: 'cinema', emoji: '🍿', label: 'Films & Séries', angle: 12, distance: 215, size: '2.4rem', rot: 12, delay: '0.06s', dur: '3.5s' },
    { id: 'photo', emoji: '📸', label: 'Photographie', angle: -15, distance: 235, size: '2.3rem', rot: -14, delay: '0.13s', dur: '3.6s' },
    { id: 'idea', emoji: '💡', label: 'Idées', angle: -40, distance: 205, size: '2.0rem', rot: 18, delay: '0.04s', dur: '3.5s' },
    { id: 'video', emoji: '🎬', label: 'Montage Vidéo', angle: -65, distance: 235, size: '2.3rem', rot: -10, delay: '0.05s', dur: '3.0s' },
    { id: 'code', emoji: '💻', label: 'Dév Web', angle: -90, distance: 215, size: '2.2rem', rot: 10, delay: '0.07s', dur: '4.0s' },
    { id: 'sparkles', emoji: '✨', label: 'Créativité', angle: -115, distance: 245, size: '1.9rem', rot: 22, delay: '0.15s', dur: '2.6s' }
];

function MiniBio() {
    const [isHovered, setIsHovered] = useState(false);
    const wrapperRef = useRef(null);
    const photoRef = useRef(null);
    const activeRef = useRef(false);

    useEffect(() => {
        activeRef.current = isHovered;
    }, [isHovered]);

    // Survol à la souris calculé avec la position réelle du curseur, et seulement quand il bouge
    // (ou quand la page défile). Les émojis et la photo flottent en continu : avec les événements
    // d'entrée/sortie, un émoji qui passait sous un curseur immobile refermait tout.
    useEffect(() => {
        let last = null;
        let raf = 0;

        const evaluate = () => {
            raf = 0;
            const photo = photoRef.current;
            const wrapper = wrapperRef.current;
            if (!last || !photo || !wrapper) return;

            const r = photo.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const radius = r.width / 2;
            const dist = Math.hypot(last.x - cx, last.y - cy);

            if (!activeRef.current) {
                // S'ouvre quand la souris arrive sur la photo
                if (dist <= radius) setIsHovered(true);
                return;
            }

            // Reste ouvert tant que la souris est dans le nuage d'émojis autour de la photo
            let outer = radius + 60;
            wrapper.querySelectorAll('.bio-emoji-item').forEach((el) => {
                const b = el.getBoundingClientRect();
                const d = Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy) + b.width / 2 + 16;
                if (d > outer) outer = d;
            });
            if (dist > outer) setIsHovered(false);
        };

        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(evaluate);
        };
        const onMove = (e) => {
            if (e.pointerType !== 'mouse') return;
            last = { x: e.clientX, y: e.clientY };
            schedule();
        };
        // La souris quitte la fenêtre : on referme
        const onLeaveWindow = () => {
            last = null;
            if (activeRef.current) setIsHovered(false);
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('scroll', schedule, { passive: true });
        document.documentElement.addEventListener('mouseleave', onLeaveWindow);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('scroll', schedule);
            document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
        };
    }, []);

    return (
        <div className="container-fluid p-md-5 p-3 text-dark" id="mini_bio">
            <div className="bio">
                <div className="bio-photo-col">
                    <div
                        className={`bio-photo-wrapper ${isHovered ? 'active' : ''}`}
                        ref={wrapperRef}
                        // Souris : gérée par la position du curseur (voir plus haut), un clic ne change rien.
                        // Doigt / stylet : un toucher ouvre ou ferme.
                        onPointerUp={(e) => {
                            if (e.pointerType === 'mouse') return;
                            setIsHovered(prev => !prev);
                        }}
                        title="Survolez pour voir mes compétences !"
                    >
                        <img
                            src={import.meta.env.BASE_URL + "image/mini-bio-corentin.webp"}
                            ref={photoRef}
                            className="img-fluid bio-photo"
                            alt="Corentin Le Roux"
                            id="photo_mini_bio"
                            loading="lazy"
                            decoding="async"
                        />

                        {/* Éléments émojis jaillissants sans fond ni contour */}
                        <div className="bio-emojis-scatter" aria-hidden="true">
                            {RANDOM_EMOJIS.map((item, index) => {
                                const rad = (item.angle * Math.PI) / 180;
                                const tx = Math.round(Math.cos(rad) * item.distance);
                                const ty = Math.round(Math.sin(rad) * item.distance);
                                // Mobile : direction (cos/sin) + petit décalage pour garder un effet « nuage »,
                                // le rayon réel est fixé en CSS selon la taille de la photo
                                const cos = Math.cos(rad).toFixed(3);
                                const sin = Math.sin(rad).toFixed(3);
                                const jitter = Math.round(((item.distance - 205) / 40) * 10);

                                return (
                                    <div
                                        key={item.id}
                                        className={`bio-emoji-item emoji-${item.id}`}
                                        style={{
                                            '--tx': `${tx}px`,
                                            '--ty': `${ty}px`,
                                            '--cos': cos,
                                            '--sin': sin,
                                            '--jitter': `${jitter}px`,
                                            '--rot': `${item.rot}deg`,
                                            '--size': item.size,
                                            '--delay': item.delay,
                                            '--anim-dur': item.dur,
                                            '--anim-delay': `${index * 0.25}s`
                                        }}
                                    >
                                        <span className="emoji-glyph">{item.emoji}</span>
                                        <span className="emoji-tooltip">{item.label}</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Indication discrète */}
                        <div className="bio-hover-hint">
                            <span className="hint-desktop">✨ Survolez-moi</span>
                            <span className="hint-mobile">✨ Touchez la photo</span>
                        </div>
                    </div>
                </div>
                <motion.div
                    className="bio-side"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h2 className="bio-hello">
                        Salut ! <span className="wave" aria-hidden="true">👋</span>
                    </h2>

                    <div className="bio-copy">
                        <p>
                            Moi c'est <b>Corentin</b>, j’ai 21 ans, je suis un étudiant de <b>BUT MMI</b> et comme le dit mon nom je suis roux ! Marrant non ?
                        </p>
                        <p>
                            Bon restons sérieux. La formation MMI n’a pas été mon premier choix. En effet, c’est à la suite d'une année en <b>Réseaux et Télécoms</b> que je suis arrivé ici, en MMI.
                        </p>
                        <p>
                            Et vous savez quoi ? J’adore cette formation ! Les compétences enseignées telles que <b>le graphisme</b> et <b>la 3D</b> me rapprochent de plus en plus de mon objectif de devenir <b>graphiste</b>.
                        </p>
                        <p>
                            Sinon, j’adore écouter de la musique, faire du sport, et bien sûr regarder des films et des séries. Très gros rêveur, j’adorerai traverser l’Egypte pour découvrir son histoire et ces paysages… sans oublier les chameaux ! 🐪
                        </p>
                    </div>

                    <p className="bio-outro">
                        Bon laissons les chameaux en Egypte et venez lire la suite de mon portfolio !
                        <strong>Bonne lecture.</strong>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

export default MiniBio;
