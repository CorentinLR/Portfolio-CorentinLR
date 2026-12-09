import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Progression du BUT MMI (septembre 2024 → juin 2027), calculée à partir de la date du jour
const MMI_START = new Date(2024, 8, 1);
const MMI_END = new Date(2027, 5, 30);
const mmiProgress = Math.min(
    100,
    Math.max(0, Math.round(((Date.now() - MMI_START) / (MMI_END - MMI_START)) * 100))
);
const mmiYear = Math.min(3, Math.max(1, Math.ceil(mmiProgress / (100 / 3))));

// Du plus récent au plus ancien, comme une frise qu'on remonte
const STEPS = [
    {
        year: '2027',
        dates: 'Sept. 2024 → Juin 2027',
        place: 'Lannion',
        icon: 'fa-photo-film',
        title: 'BUT MMI',
        role: "Métiers du Multimédia et de l'Internet",
        desc: 'Audiovisuel, design graphique et développement web au même endroit.',
        current: true,
    },
    {
        year: '2024',
        dates: 'Sept. 2023 → Juin 2024',
        place: 'Lannion',
        icon: 'fa-network-wired',
        title: 'BUT R&T',
        role: 'Réseaux & Télécoms — 1re année validée',
        desc: 'Bases solides en réseaux et systèmes avant ma réorientation vers le multimédia.',
    },
    {
        year: '2023',
        dates: 'Juin 2023',
        place: 'Saint-Brieuc',
        icon: 'fa-microchip',
        title: 'Bac STI2D',
        role: 'Option SIN — Lycée Chaptal',
        desc: 'Ma première vraie découverte de la programmation et du numérique.',
    },
];

function Parcours() {
    const timelineRef = useRef(null);

    // La ligne centrale se remplit au fil du défilement : vide quand le haut de la frise
    // arrive aux 3/4 de l'écran, pleine quand son bas atteint 60 % de l'écran.
    // Mesuré à chaque défilement (le hero qui se replie décale toute la page).
    const progress = useMotionValue(0);
    const fill = useSpring(progress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        let raf = 0;
        const measure = () => {
            raf = 0;
            const el = timelineRef.current;
            if (!el) return;
            const { top, height } = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = (vh * 0.75 - top) / (height + vh * 0.15);
            progress.set(Math.min(1, Math.max(0, p)));
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [progress]);

    return (
        <div className="container-fluid mt-3" id="parcours">
            <div className="section-header">
                <div className="section-tag">
                    <span className="section-tag-num">04</span>
                    <span className="section-tag-sep">//</span>
                    <span className="section-tag-name">PARCOURS ACADÉMIQUE</span>
                </div>
                <h1 className="section-main-title" id="titre_parcours">PARCOURS</h1>
                <p className="section-description">
                    De la technique au créatif, chaque étape m'a rapproché de l'image.
                </p>
            </div>

            <div className="journey" ref={timelineRef}>
                <div className="journey-spine" aria-hidden="true">
                    <motion.div className="journey-spine-fill" style={{ scaleY: fill }} />
                </div>

                <ol className="journey-list">
                    {STEPS.map((step, index) => {
                        const side = index % 2 === 0 ? 'left' : 'right';
                        return (
                            <li key={step.title} className={`journey-item is-${side} ${step.current ? 'is-current' : ''}`}>
                                <span className="journey-year" aria-hidden="true">{step.year}</span>
                                <span className="journey-dot" aria-hidden="true"></span>

                                <motion.article
                                    className="journey-card"
                                    initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <div className="journey-meta">
                                        <span>
                                            {step.dates} · {step.place}
                                        </span>
                                        <span className="journey-icon">
                                            <i className={`fa-solid ${step.icon}`}></i>
                                        </span>
                                    </div>

                                    <h3 className="journey-title">{step.title}</h3>
                                    <p className="journey-role">{step.role}</p>
                                    <p className="journey-desc">{step.desc}</p>

                                    {step.current && (
                                        <div className="journey-progress" aria-label={`Année ${mmiYear} sur 3`}>
                                            <span className="journey-live">
                                                <span className="journey-live-dot"></span>
                                                En cours
                                            </span>
                                            <div className="journey-progress-bar">
                                                <motion.span
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${mmiProgress}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                                                />
                                            </div>
                                            <span className="journey-progress-label">Année {mmiYear}/3</span>
                                        </div>
                                    )}
                                </motion.article>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}

export default Parcours;
