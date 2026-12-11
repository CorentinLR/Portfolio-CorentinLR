import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { allProjects } from '../data/allProjects';

const IMG = import.meta.env.BASE_URL + 'image/';
const EASE = [0.22, 1, 0.36, 1];

// Un domaine = ce que je sais faire + les outils + tous les projets du domaine (filtre de la page Projets)
const EXPERTISES = [
    {
        title: 'Communication',
        desc: 'Comprendre une cible, auditer une marque et construire la stratégie qui lui parle au bon endroit.',
        skills: ['Audit', 'Stratégie', 'Réseaux sociaux', 'UX & personas'],
        tools: [],
        filter: 'communication',
    },
    {
        title: 'Audiovisuel',
        desc: 'Du scénario au montage final : tourner, éclairer, enregistrer le son et étalonner pour raconter une histoire.',
        skills: ['Tournage', 'Montage', 'Étalonnage', 'Prise de son'],
        tools: [
            { name: 'DaVinci Resolve', logo: 'DaVinci_Resolve_Studio.webp' },
            { name: 'Sony A7 III', logo: 'appareil_photo.webp' },
        ],
        filter: 'av',
    },
    {
        title: 'Graphisme',
        desc: 'Logos, affiches et chartes graphiques : des images qui se reconnaissent et qui portent un message.',
        skills: ['Identité visuelle', 'Affiches', 'Chartes graphiques', 'Retouche'],
        tools: [
            { name: 'Affinity Designer', logo: 'affinity designer logo.webp' },
            { name: 'Affinity Photo', logo: 'logo_affinity_photo.webp' },
        ],
        filter: 'graphisme',
    },
    {
        title: 'Création 3D',
        desc: 'Modéliser, texturer et éclairer des univers miniatures, jusqu’au rendu et à l’animation.',
        skills: ['Modélisation', 'Textures', 'Éclairage', 'Rendu'],
        tools: [{ name: 'Blender', icon: 'fa-cube' }],
        filter: '3d',
    },
    {
        title: 'Développement web',
        desc: 'Des interfaces responsives et vivantes, du HTML jusqu’à React, branchées sur de vraies données.',
        skills: ['HTML / CSS', 'JavaScript', 'React', 'API'],
        tools: [{ name: 'VS Code', logo: 'visual_studio_code.webp' }],
        filter: 'dev',
    },
];

function SavoirFaire() {
    return (
        <section className="container-fluid" id="savoir_faire" aria-labelledby="sk-title">
            <header className="sk-head">
                <motion.h2
                    id="sk-title"
                    className="sk-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.7, ease: EASE }}
                >
                    Compétences<span className="sk-dot">.</span>
                </motion.h2>
                <motion.p
                    className="sk-intro"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                >
                    De l’idée au rendu final : cinq domaines que je pratique, et les projets qui le prouvent.
                </motion.p>
            </header>

            <ol className="sk-list">
                {EXPERTISES.map((e, i) => {
                    const projects = allProjects.filter((p) => p.type === e.filter);
                    return (
                    <motion.li
                        key={e.title}
                        className="sk-item"
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                    >
                        <Link to={`/projets?filtre=${e.filter}`} className="sk-row">
                            <span className="sk-num" aria-hidden="true">
                                {String(i + 1).padStart(2, '0')}
                            </span>

                            <h3 className="sk-name">{e.title}</h3>

                            <div className="sk-body">
                                <p className="sk-desc">{e.desc}</p>
                                <ul className="sk-skills" aria-label="Savoir-faire">
                                    {e.skills.map((s) => (
                                        <li key={s}>{s}</li>
                                    ))}
                                </ul>
                                {e.tools.length > 0 && (
                                    <ul className="sk-tools" aria-label="Outils">
                                        {e.tools.map((t) => (
                                            <li key={t.name}>
                                                {t.logo ? (
                                                    <img src={IMG + t.logo} alt="" loading="lazy" decoding="async" />
                                                ) : (
                                                    <i className={`fa-solid ${t.icon}`} aria-hidden="true"></i>
                                                )}
                                                {t.name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <figure className="sk-proof">
                                {/* Les vignettes des projets du domaine, en éventail */}
                                <div className="sk-proof-stack" data-count={Math.min(projects.length, 3)}>
                                    {projects.slice(0, 3).map((p) => (
                                        <img
                                            key={p.id}
                                            src={p.image}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className={p.image.includes('-modified') ? 'is-boosted' : ''}
                                        />
                                    ))}
                                </div>
                                <figcaption>
                                    <span className="sk-proof-label">
                                        {projects.length} projet{projects.length > 1 ? 's' : ''}
                                    </span>
                                    <span className="sk-proof-name">
                                        {projects.length > 1 ? 'Voir les projets' : 'Voir le projet'}
                                        <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                                    </span>
                                </figcaption>
                            </figure>
                        </Link>
                    </motion.li>
                    );
                })}
            </ol>
        </section>
    );
}

export default SavoirFaire;
