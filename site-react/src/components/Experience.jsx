import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
    {
        year: "2026",
        type: "Stage",
        variant: "stage",
        icon: "fa-bullhorn",
        company: "Aerosolution",
        companyNote: "Startup",
        role: "Chargé de communication & marketing",
        skills: [
            { icon: "fa-pen-ruler", label: "Création graphique" },
            { icon: "fa-chart-line", label: "Stratégie digitale" },
            { icon: "fa-handshake", label: "Marketing B2B" },
        ],
    },
    {
        year: "2026",
        type: "Saisonnier",
        variant: "job",
        icon: "fa-boxes-stacked",
        company: "Mediaposte",
        companyNote: "Centre de tri",
        role: "Agent de production",
        skills: [
            { icon: "fa-list-check", label: "Organisation" },
            { icon: "fa-bullseye", label: "Rigueur" },
            { icon: "fa-people-group", label: "Équipe" },
        ],
    },
    {
        year: "2024",
        type: "Saisonnier",
        variant: "job",
        icon: "fa-truck-fast",
        company: "Courrier & logistique",
        companyNote: "Livraison",
        role: "Tri et livraison de colis",
        skills: [
            { icon: "fa-person-walking-arrow-right", label: "Autonomie" },
            { icon: "fa-face-smile", label: "Sens du service" },
            { icon: "fa-stopwatch", label: "Efficacité" },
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

            <div className="xp-grid">
                {EXPERIENCES.map((exp, index) => (
                    <motion.article
                        key={exp.company}
                        className={`xp-card xp-${exp.variant}`}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                    >
                        <div className="xp-visual" aria-hidden="true">
                            <i className={`fa-solid ${exp.icon}`}></i>
                        </div>

                        <div className="xp-body">
                            <div className="xp-meta">
                                <span className="xp-year">{exp.year}</span>
                                <span className="xp-type">{exp.type}</span>
                            </div>

                            <h3 className="xp-company">{exp.company}</h3>
                            <p className="xp-note">{exp.companyNote}</p>
                            <p className="xp-role">{exp.role}</p>

                            <ul className="xp-skills">
                                {exp.skills.map((s) => (
                                    <li key={s.label}>
                                        <span className="xp-skill-icon"><i className={`fa-solid ${s.icon}`}></i></span>
                                        <span className="xp-skill-label">{s.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    );
}

export default Experience;
