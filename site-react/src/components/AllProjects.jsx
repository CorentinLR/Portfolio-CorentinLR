import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navigation from './Navigation';
import Contact from './Contact';
import { allProjects } from '../data/allProjects';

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
