import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navigation from './Navigation';
import Contact from './Contact';

// Exporté : la section Compétences s'en sert pour montrer les projets de chaque domaine
export const allProjects = [
    {
        id: 1,
        slug: 'pokedex',
        title: "Site Web Pokemon",
        category: "DÉVELOPPEMENT WEB",
        type: "dev",
        image: import.meta.env.BASE_URL + "image/site_pokemon_accueil-modified.webp",
        link: import.meta.env.BASE_URL + "projects/pokemon/index.html",
        description: "Création d'un Pokédex interactif complet consommant l'API PokeAPI pour afficher statistiques, types et images. Inclus une gestion de collection et une interface dynamique en JS.",
        tags: ["HTML", "CSS", "JS", "API"]
    },
    {
        id: 3,
        slug: 'affiche-de-film',
        title: "Affiche de Film",
        category: "GRAPHISME",
        type: "graphisme",
        image: import.meta.env.BASE_URL + "image/affiche-modified.webp",
        link: import.meta.env.BASE_URL + "image/affiche.webp",
        description: "Conception d'une affiche de cinéma réaliste respectant les codes de l'industrie (billing block, hiérarchie visuelle). Travail de composition complexe et d'étalonnage sous Affinity Photo.",
        tags: ["Affinity Photo", "Retouche", "Composition"]
    },
    {
        id: 4,
        slug: 'affiche-alwest-fest',
        title: "Affiche Festival",
        category: "GRAPHISME",
        type: "graphisme",
        image: import.meta.env.BASE_URL + "image/Affiche_SAE103_mod_thumb.webp",
        link: import.meta.env.BASE_URL + "image/Affiche_SAE103.webp",
        description: "Création d'une affiche promotionnelle pour le festival MMI 'A l'West Fest'. Travail sur la typographie et la mise en page vectorielle sous Affinity Designer.",
        tags: ["Affinity Designer", "Design", "Affiche"]
    },
    {
        id: 5,
        slug: 'logo-streetwear',
        title: "Logo Streetwear",
        category: "GRAPHISME",
        type: "graphisme",
        image: import.meta.env.BASE_URL + "image/Hover_Streetwear_NSB-modified.webp",
        link: import.meta.env.BASE_URL + "image/Hover_Streetwear_NSB.webp",
        description: "Création d'une identité visuelle complète pour une marque de streetwear (Höver). Recherche de logotype et déclinaisons graphiques sous Illustrator.",
        tags: ["Branding", "Logo", "Illustrator"]
    },
    {
        id: 6,
        slug: 'audit-alwest-fest',
        title: "Audit A l'West Fest",
        category: "COMMUNICATION",
        type: "communication",
        image: import.meta.env.BASE_URL + "image/AWF_Background-modified.webp",
        link: import.meta.env.BASE_URL + "image/pdf/Doc_ALWestFest.pdf",
        teaserLink: "https://youtu.be/0emCXXQGf1o",
        description: "Dossier d'audit de communication et stratégie marketing pour le festival MMI de l'IUT de Lannion. Inclus des recommandations réseaux sociaux, e-mailing et un teaser vidéo.",
        tags: ["Audit", "Marketing", "Analyse"]
    },
    {
        id: 7,
        slug: 'audit-arches-papers',
        title: "Audit Arches Papers",
        category: "COMMUNICATION",
        type: "communication",
        image: import.meta.env.BASE_URL + "image/Arches-modified.webp",
        link: import.meta.env.BASE_URL + "image/pdf/Doc_ArchesPapers.pdf",
        secondaryLink: import.meta.env.BASE_URL + "image/pdf/Diapo_ArchesPapers.pdf",
        description: "Analyse stratégique de l'image de marque de l'entreprise Arches Papers. Étude de la communication existante et propositions d'amélioration pour les supports print et digitaux.",
        tags: ["Stratégie", "Communication"]
    },
    {
        id: 9,
        slug: 'be-green',
        title: "Be Green",
        category: "GESTION DE PROJET",
        type: "gestion",
        image: import.meta.env.BASE_URL + "image/affiche_ODD15-modified.webp",
        link: import.meta.env.BASE_URL + "image/affiche_ODD15.webp",
        primaryLabel: "Voir l'affiche",
        extraLinks: [
            { label: "Cahier des charges", url: import.meta.env.BASE_URL + "image/pdf/Cahier_des_charges.pdf", icon: "fa-file-invoice" },
            { label: "Résumé du projet", url: import.meta.env.BASE_URL + "image/pdf/Resume_projet.pdf", icon: "fa-file-lines" },
            { label: "Fiche état des lieux", url: import.meta.env.BASE_URL + "image/pdf/Fiche_etat-des-lieux.pdf", icon: "fa-clipboard-list" },
            { label: "Fiche idée", url: import.meta.env.BASE_URL + "image/pdf/Fiche_idee.pdf", icon: "fa-lightbulb" }
        ],
        description: "Campagne de sensibilisation à l'éco-conception (ODD 15). Projet mené en agence avec cahier des charges, gestion de projet agile (Scrum) et création de supports de communication durables.",
        tags: ["Eco-conception", "Management", "Agile"]
    },
    {
        id: 10,
        slug: 'mini-projet-bulma',
        title: "Mini-Projet Bulma",
        category: "DÉVELOPPEMENT WEB",
        type: "dev",
        image: import.meta.env.BASE_URL + "image/mini_projet_bulma-modified.webp",
        link: import.meta.env.BASE_URL + "projects/bulma/index.html",
        description: "Intégration d'une interface inspirée de Spotify utilisant le framework CSS Bulma. Mise en pratique des composants responsive (cards, hero, navbar).",
        tags: ["HTML", "Bulma", "Intégration"]
    },
    {
        id: 11,
        slug: 'mini-projet-js',
        title: "Mini-Projet JS",
        category: "DÉVELOPPEMENT WEB",
        type: "dev",
        image: import.meta.env.BASE_URL + "image/Capture d'écran 2026-03-19 183226-modified.webp",
        link: import.meta.env.BASE_URL + "projects/js/index.html",
        description: "Développement d'une application de cartographie interactive listant les arbres remarquables des Côtes-d'Armor via l'API Leaflet. Gestion dynamique des données et du DOM.",
        tags: ["JavaScript", "Logique", "DOM"]
    },
    {
        id: 12,
        slug: 'la-derniere-presence',
        title: "La Dernière Présence",
        category: "AUDIOVISUEL",
        type: "av",
        image: import.meta.env.BASE_URL + "image/la_derniere_presence-modified.webp",
        link: "https://youtu.be/kK0-WsOrHQs",
        description: "Court métrage étudiant réalisé de A à Z : scénarisation, tournage au Sony A7 III, montage et colorimétrie sous DaVinci Resolve. Narration visuelle atmosphérique sans dialogue.",
        tags: ["Réalisation", "DaVinci", "Court Métrage"]
    },
    {
        id: 13,
        slug: 'article-sport-2050',
        title: "Article Sport 2050",
        category: "ÉCRITURE",
        type: "ecriture",
        image: import.meta.env.BASE_URL + "image/Capture d'écran 2026-03-19 1835498-modified.webp",
        link: import.meta.env.BASE_URL + "image/pdf/article_sport_2050.pdf",
        primaryLabel: "Voir l'article",
        description: "Rédaction d'un article de prospective imaginant l'évolution de l'IUT d'ici 2050. Travail de recherche, d'écriture journalistique et de mise en page documentaire.",
        tags: ["Rédaction", "Prospective"]
    },
    {
        id: 14,
        slug: 'diorama-3d',
        title: "Blender (Diorama 3D)",
        category: "CRÉATION 3D",
        type: "3d",
        image: import.meta.env.BASE_URL + "image/diorama_3D-modified.webp",
        link: import.meta.env.BASE_URL + "image/video/animation_blender3D.mp4",
        primaryLabel: "Voir l'animation",
        description: "Modélisation et rendu d'un diorama 3D sous Blender. Création d'un univers miniature avec travail sur les textures, l'éclairage et la composition spatiale.",
        tags: ["3D", "Blender", "Modélisation"]
    },
    {
        id: 15,
        slug: 'interviews',
        title: "Interviews",
        category: "AUDIOVISUEL",
        type: "av",
        image: import.meta.env.BASE_URL + "image/interviews-modified.webp",
        link: "https://youtu.be/DNacGt-3G5U",
        description: "Réalisation d'une série d'interviews audiovisuelles pour un concept de bar à thèmes. Travail sur la prise de son, l'éclairage studio et le montage dynamique.",
        tags: ["Interview", "Montage", "Prise de son"]
    },
    {
        id: 17,
        slug: 'peche-a-pied',
        title: "Application de pêche à pied",
        category: "UX/UI",
        type: "uxui",
        image: import.meta.env.BASE_URL + "image/Capture d'écran 2026-03-19 185630-modified.webp",
        link: import.meta.env.BASE_URL + "image/pdf/Application pêche à pied.pdf",
        primaryLabel: "Voir le dossier",
        description: "Conception de l'expérience utilisateur pour une application de pêche à pied. Réalisation de personas, parcours utilisateur (UJM) et prototypage haute fidélité.",
        tags: ["UX Design", "UI Design", "Prototypage"]
    },
    {
        id: 18,
        slug: 'poster-datalogie',
        title: "Poster Datalogie",
        category: "GRAPHISME",
        type: "graphisme",
        image: import.meta.env.BASE_URL + "image/Capture d'écran 2026-03-19 185727-modified.webp",
        link: import.meta.env.BASE_URL + "image/Poster_Satellite.webp",
        primaryLabel: "Voir le poster",
        description: "Création d'un poster scientifique et esthétique basé sur des données satellites. Analyse de données brutes et retranscription graphique sémantique.",
        tags: ["Data Design", "Affiche", "Sémantique"]
    }
];

function AllProjects() {
    // Le filtre vit dans l'adresse (/projets?filtre=graphisme) : la section Compétences peut ouvrir la page déjà filtrée
    const [params, setParams] = useSearchParams();
    const filter = params.get('filtre') || 'all';
    const setFilter = (f) => setParams(f === 'all' ? {} : { filtre: f }, { replace: true });

    const filteredProjects = filter === 'all'
        ? allProjects
        : allProjects.filter(p => p.type === filter);

    return (
        <>
            <Navigation />

            <div className="container-fluid all-projects-container">
                <div className="text-center mb-4">
                    <div>
                        <Link to="/#projets_experiences" className="btn-back">
                            <i className="fa-solid fa-arrow-left-long"></i>
                            <span>Retour au portfolio</span>
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="all-projects-filter-bar mb-4">
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        Tout
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'dev' ? 'active' : ''}`}
                        onClick={() => setFilter('dev')}
                    >
                        Développement Web
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'av' ? 'active' : ''}`}
                        onClick={() => setFilter('av')}
                    >
                        Audiovisuel
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'graphisme' ? 'active' : ''}`}
                        onClick={() => setFilter('graphisme')}
                    >
                        Graphisme
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'communication' ? 'active' : ''}`}
                        onClick={() => setFilter('communication')}
                    >
                        Communication
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'uxui' ? 'active' : ''}`}
                        onClick={() => setFilter('uxui')}
                    >
                        UX/UI
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === '3d' ? 'active' : ''}`}
                        onClick={() => setFilter('3d')}
                    >
                        Création 3D
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'ecriture' ? 'active' : ''}`}
                        onClick={() => setFilter('ecriture')}
                    >
                        Écriture
                    </button>
                    <button
                        type="button"
                        className={`all-projects-filter-btn ${filter === 'gestion' ? 'active' : ''}`}
                        onClick={() => setFilter('gestion')}
                    >
                        Gestion de Projet
                    </button>
                </div>

                {/* Grid */}
                <div className="project-grid">
                    {filteredProjects.map(project => (
                        <Link
                            key={project.id}
                            to={`/projets/${project.slug}`}
                            className="project-card"
                            style={{ cursor: 'pointer', overflow: 'hidden', display: 'block' }}
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                decoding="async"
                                style={{
                                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                    objectFit: 'cover', zIndex: 0
                                }}
                            />

                            <div className="project-overlay" style={{ zIndex: 1 }}>
                                <div className="project-info">
                                    <span className="project-category">{project.category}</span>
                                    <h3>{project.title}</h3>
                                    <div className="mt-2">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="badge bg-white text-dark me-1 opacity-75">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <Contact />
        </>
    );
}

export default AllProjects;
