import React from 'react';
import { motion } from 'framer-motion';

// Progression du BUT MMI (septembre 2024 → juin 2027), calculée à partir de la date du jour
const MMI_START = new Date(2024, 8, 1);
const MMI_END = new Date(2027, 5, 30);
const mmiProgress = Math.min(
    100,
    Math.max(0, Math.round(((Date.now() - MMI_START) / (MMI_END - MMI_START)) * 100))
);
const mmiYear = Math.min(3, Math.max(1, Math.ceil(mmiProgress / (100 / 3))));

// Ordre chronologique : de gauche à droite (ordinateur), de haut en bas (mobile)
const STEPS = [
    {
        period: "2023",
        status: "Diplômé",
        icon: "fa-microchip",
        title: "Bac STI2D",
        subtitle: "Option SIN",
        place: "Lycée Chaptal · Saint-Brieuc",
        tags: [
            { icon: "fa-code", label: "Programmation" },
            { icon: "fa-bolt", label: "Électronique" },
        ],
    },
    {
        period: "2024",
        status: "1re année validée",
        icon: "fa-network-wired",
        title: "BUT R&T",
        subtitle: "Réseaux & Télécoms",
        place: "IUT de Lannion",
        tags: [
            { icon: "fa-server", label: "Réseaux IP" },
            { icon: "fa-gears", label: "Systèmes" },
        ],
    },
    {
        period: "2024 — 2027",
        status: "En cours",
        current: true,
        icon: "fa-photo-film",
        title: "BUT MMI",
        subtitle: "Métiers du Multimédia et de l'Internet",
        place: "IUT de Lannion",
        tags: [
            { icon: "fa-video", label: "Audiovisuel" },
            { icon: "fa-pen-nib", label: "Graphisme" },
            { icon: "fa-laptop-code", label: "Web" },
        ],
    },
];

function Parcours() {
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
                    De la technique au créatif : trois étapes, une même passion du numérique.
                </p>
            </div>

            <ol className="roadmap">
                {STEPS.map((step, index) => (
                    <motion.li
                        key={step.title}
                        className={`roadmap-step ${step.current ? 'is-current' : ''}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                    >
                        <div className="roadmap-node" aria-hidden="true">
                            <i className={`fa-solid ${step.icon}`}></i>
                        </div>

                        <div className="roadmap-card">
                            <div className="roadmap-meta">
                                <span className="roadmap-period">{step.period}</span>
                                <span className={`roadmap-status ${step.current ? 'live' : ''}`}>
                                    {step.current && <span className="roadmap-live-dot"></span>}
                                    {step.status}
                                </span>
                            </div>

                            <h3 className="roadmap-title">{step.title}</h3>
                            <p className="roadmap-subtitle">{step.subtitle}</p>

                            <p className="roadmap-place">
                                <i className="fa-solid fa-location-dot"></i>
                                {step.place}
                            </p>

                            {step.current && (
                                <div className="roadmap-progress" aria-label={`Année ${mmiYear} sur 3`}>
                                    <div className="roadmap-progress-bar">
                                        <motion.span
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${mmiProgress}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                                        />
                                    </div>
                                    <span className="roadmap-progress-label">Année {mmiYear}/3</span>
                                </div>
                            )}

                            <ul className="roadmap-tags">
                                {step.tags.map((t) => (
                                    <li key={t.label}>
                                        <i className={`fa-solid ${t.icon}`}></i>
                                        {t.label}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.li>
                ))}
            </ol>
        </div>
    );
}

export default Parcours;
