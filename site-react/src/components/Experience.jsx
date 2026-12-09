import React from 'react';
import { motion } from 'framer-motion';

// Liste éditoriale (même esprit que « Mes réalisations ») avec la grande année pâle du Parcours
const EXPERIENCES = [
    {
        year: '2026',
        type: 'Stage',
        variant: 'stage',
        icon: 'fa-bullhorn',
        company: 'Aerosolution',
        companyNote: 'Startup',
        role: 'Chargé de communication & marketing',
        skills: [
            { icon: 'fa-pen-ruler', label: 'Création graphique' },
            { icon: 'fa-chart-line', label: 'Stratégie digitale' },
            { icon: 'fa-handshake', label: 'Marketing B2B' },
        ],
    },
    {
        year: '2026',
        type: 'Saisonnier',
        variant: 'job',
        icon: 'fa-boxes-stacked',
        company: 'Mediaposte',
        companyNote: 'Centre de tri',
        role: 'Agent de production',
        skills: [
            { icon: 'fa-list-check', label: 'Organisation' },
            { icon: 'fa-bullseye', label: 'Rigueur' },
            { icon: 'fa-people-group', label: 'Équipe' },
        ],
    },
    {
        year: '2024',
        type: 'Saisonnier',
        variant: 'job',
        icon: 'fa-truck-fast',
        company: 'Courrier & logistique',
        companyNote: 'Livraison',
        role: 'Tri et livraison de colis',
        skills: [
            { icon: 'fa-person-walking-arrow-right', label: 'Autonomie' },
            { icon: 'fa-face-smile', label: 'Sens du service' },
            { icon: 'fa-stopwatch', label: 'Efficacité' },
        ],
    },
];

function Experience() {
    return (
        <div className="container_experience" id="experiences">
            <div className="section-header">
                <div className="section-tag">
                    <span className="section-tag-num">05</span>
                    <span className="section-tag-sep">//</span>
                    <span className="section-tag-name">MONDE DU TRAVAIL</span>
                </div>
                <h1 className="section-main-title" id="titre_experiences">EXPÉRIENCES PROFESSIONNELLES</h1>
                <p className="section-description">
                    Des missions concrètes qui ont forgé mon autonomie et ma rigueur.
                </p>
            </div>

            <ol className="jobs">
                {EXPERIENCES.map((exp, index) => (
                    <motion.li
                        key={exp.company}
                        className={`job job-${exp.variant}`}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="job-year" aria-hidden="true">{exp.year}</span>

                        <span className="job-num">{String(index + 1).padStart(2, '0')}</span>

                        <span className="job-icon" aria-hidden="true">
                            <i className={`fa-solid ${exp.icon}`}></i>
                        </span>

                        <div className="job-main">
                            <div className="job-meta">
                                <span className="job-type">{exp.type}</span>
                                <span>{exp.year}</span>
                                <span>·</span>
                                <span>{exp.companyNote}</span>
                            </div>
                            <h3 className="job-company">
                                <i className="fa-solid fa-arrow-right job-arrow" aria-hidden="true"></i>
                                {exp.company}
                            </h3>
                            <p className="job-role">{exp.role}</p>
                        </div>

                        <ul className="job-skills" aria-label="Compétences développées">
                            {exp.skills.map((s) => (
                                <li key={s.label}>
                                    <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                                    <span>{s.label}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.li>
                ))}
            </ol>
        </div>
    );
}

export default Experience;
