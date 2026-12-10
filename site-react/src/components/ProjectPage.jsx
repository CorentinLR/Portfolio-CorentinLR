import React, { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navigation from './Navigation';
import Contact from './Contact';
import { PROJECT_PAGES, getProjectPage } from '../data/projectPages';

const BASE = import.meta.env.BASE_URL;
const EASE = [0.22, 1, 0.36, 1];
const url = (u) => (/^https?:/.test(u) ? u : BASE + u);

/*
 * Page détaillée d'un projet : titre, infos, visuel principal, accroche,
 * puis les étapes numérotées (texte + visuel) et le projet suivant.
 */

/*
 * Curseur avant / après : les deux images sont superposées, celle de gauche est coupée
 * à la position de la poignée. On la fait glisser à la souris, au doigt ou au clavier.
 */
function Compare({ before, after }) {
    const ref = useRef(null);
    const [pos, setPos] = useState(50);
    const dragging = useRef(false);

    const moveTo = (clientX) => {
        const r = ref.current.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
    };

    return (
        <div
            ref={ref}
            className="pp-media pp-compare"
            onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                moveTo(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
            onPointerUp={() => {
                dragging.current = false;
            }}
            onPointerCancel={() => {
                dragging.current = false;
            }}
        >
            <img src={url(after.src)} alt={after.alt} decoding="async" draggable="false" />
            <img
                src={url(before.src)}
                alt={before.alt}
                decoding="async"
                draggable="false"
                className="pp-compare-before"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />
            <div className="pp-compare-line" style={{ left: `${pos}%` }}>
                <span className="pp-compare-handle" aria-hidden="true">
                    <i className="fa-solid fa-chevron-left"></i>
                    <i className="fa-solid fa-chevron-right"></i>
                </span>
            </div>
            {/* Réglage accessible au clavier et aux lecteurs d'écran */}
            <input
                type="range"
                min="0"
                max="100"
                value={Math.round(pos)}
                onChange={(e) => setPos(Number(e.target.value))}
                className="pp-compare-range"
                aria-label={`Comparer : ${before.label} / ${after.label}`}
            />
        </div>
    );
}

function Media({ media, className = '' }) {
    if (media.type === 'compare') return <Compare before={media.before} after={media.after} />;
    if (media.type === 'youtube') {
        return (
            <div className={`pp-media pp-media-video ${className}`}>
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${media.src}?rel=0`}
                    title={media.alt}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            </div>
        );
    }
    if (media.type === 'video') {
        return (
            <div className={`pp-media ${className}`}>
                <video src={url(media.src)} autoPlay muted loop playsInline controls aria-label={media.alt} />
            </div>
        );
    }
    return (
        <div className={`pp-media ${media.tall ? 'is-tall' : ''} ${className}`}>
            <img
                src={url(media.src)}
                alt={media.alt}
                decoding="async"
                // Les visuels « -modified » existent seulement en version assombrie : on les éclaircit
                className={media.src.includes('-modified') ? 'is-boosted' : ''}
            />
        </div>
    );
}

function Reveal({ children, delay = 0, className = '' }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 0.8, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

function ProjectPage() {
    const { slug } = useParams();
    const project = getProjectPage(slug);
    if (!project) return <Navigate to="/projets" replace />;

    const index = PROJECT_PAGES.indexOf(project);
    const next = PROJECT_PAGES[(index + 1) % PROJECT_PAGES.length];

    return (
        <>
            <Navigation />

            <article className="pp" key={project.slug}>
                <header className="pp-head">
                    <Link to="/projets" className="pp-back">
                        <i className="fa-solid fa-arrow-left-long"></i>
                        <span>Retour aux projets</span>
                    </Link>
                    <Reveal>
                        <p className="pp-kicker">{project.kicker}</p>
                        <h1 className="pp-title">
                            {project.title}
                            <span className="pp-dot">.</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <dl className="pp-meta">
                            {project.meta.filter((m) => m.value).map((m) => (
                                <div key={m.label} className="pp-meta-item">
                                    <dt>{m.label}</dt>
                                    <dd>{m.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </header>

                <Reveal delay={0.25} className="pp-hero">
                    <Media media={project.hero} />
                </Reveal>

                <Reveal className="pp-intro">
                    <p>{project.intro}</p>
                </Reveal>

                <ol className="pp-steps">
                    {project.steps.map((step, i) => (
                        <li
                            key={step.title}
                            // Le curseur avant / après prend toute la largeur, sous le texte
                            className={`pp-step ${step.media ? 'has-media' : ''} ${step.media?.type === 'compare' ? 'is-wide' : ''}`}
                        >
                            <Reveal className="pp-step-text">
                                <span className="pp-step-num">{i + 1}</span>
                                <h2 className="pp-step-title">{step.title}.</h2>
                                <p>{step.text}</p>
                            </Reveal>
                            {step.media && (
                                <Reveal delay={0.1} className="pp-step-media">
                                    <Media media={step.media} />
                                </Reveal>
                            )}
                        </li>
                    ))}
                </ol>

                {project.takeaway && (
                    <Reveal className="pp-takeaway">
                        <h2 className="pp-step-title">Ce que j’en retiens.</h2>
                        <p>{project.takeaway}</p>
                    </Reveal>
                )}

                {project.links?.length > 0 && (
                    <Reveal className="pp-links">
                        {project.links.map((l) => (
                            <a key={l.label} href={url(l.url)} target="_blank" rel="noopener noreferrer" className="pp-link">
                                {l.label} <i className={`${l.icon} ms-2`}></i>
                            </a>
                        ))}
                    </Reveal>
                )}

                <Link to={`/projets/${next.slug}`} className="pp-next">
                    <div className="pp-next-text">
                        <span className="pp-next-label">Projet suivant</span>
                        <span className="pp-next-title">{next.title}</span>
                    </div>
                    <div className="pp-next-img">
                        <img src={url(next.cover)} alt="" loading="lazy" className={next.cover.includes('-modified') ? 'is-boosted' : ''} />
                    </div>
                </Link>
            </article>

            <Contact />
        </>
    );
}

export default ProjectPage;
