import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const BADGE = 'COMMUNICATION • VIDÉO • UX/UI • 3D • ';

// Repères rapides, lus d'un coup d'œil
const FACTS = [
    { label: 'Âge', value: '21 ans' },
    { label: 'Formation', value: 'BUT MMI' },
    { label: 'Ville', value: 'Lannion' },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

// Apparition en cascade des éléments du texte
const rise = (i) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.7, delay: 0.08 * i, ease: EASE },
});

function MiniBio() {
    return (
        <section className="container-fluid" id="mini_bio" aria-labelledby="ab-title">
            <div className="ab">
                <div className="ab-text">
                    <motion.p className="ab-kicker" {...rise(0)}>
                        <span className="ab-kicker-dot" aria-hidden="true"></span>
                        Salut ! Moi c’est
                    </motion.p>

                    <motion.h1 id="ab-title" className="ab-title" {...rise(1)}>
                        Corentin
                        <br />
                        Le Roux<span className="sk-dot">.</span>
                    </motion.h1>

                    <motion.p className="ab-lead" {...rise(2)}>
                        Je mêle <b>communication</b>, <b>audiovisuel</b> et <b>UX/UI</b> pour créer des projets qui
                        racontent quelque chose et parlent vraiment à leur public.
                    </motion.p>

                    <motion.div className="ab-copy" {...rise(3)}>
                        <p>
                            J’ai 21 ans et, comme le dit mon nom, je suis roux. Après une année en Réseaux et Télécoms, je
                            me suis réorienté en BUT MMI, et je ne regrette rien : le graphisme et la 3D m’ont donné un
                            vrai cap.
                        </p>
                        <p>
                            En dehors des projets : musique, sport, films et séries. Et un rêve : traverser l’Égypte pour
                            son histoire et ses paysages… sans oublier les chameaux ! 🐪
                        </p>
                    </motion.div>

                    <motion.div className="ab-actions" {...rise(4)}>
                        <button type="button" className="ab-btn is-primary" onClick={() => scrollTo('projets_experiences')}>
                            Voir mes réalisations
                            <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
                        </button>
                        <button type="button" className="ab-btn" onClick={() => scrollTo('contact')}>
                            Me contacter
                        </button>
                    </motion.div>
                </div>

                <div className="ab-visual">
                    <motion.figure
                        className="ab-photo"
                        initial={{ opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 28px)' }}
                        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, ease: EASE }}
                    >
                        <img
                            src={import.meta.env.BASE_URL + 'image/mini-bio-corentin.webp'}
                            alt="Corentin Le Roux"
                            decoding="async"
                        />
                        <figcaption className="ab-sticker">
                            <span aria-hidden="true">👋</span> Étudiant en BUT MMI
                        </figcaption>
                    </motion.figure>

                    {/* Badge rond qui tourne : mène aux réalisations */}
                    <button
                        type="button"
                        className="ab-badge"
                        onClick={() => scrollTo('projets_experiences')}
                        aria-label="Voir mes réalisations"
                    >
                        <svg viewBox="0 0 120 120" aria-hidden="true">
                            <defs>
                                <path id="ab-badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                            </defs>
                            <text>
                                <textPath href="#ab-badge-circle" textLength="286" lengthAdjust="spacing">
                                    {BADGE}
                                </textPath>
                            </text>
                        </svg>
                        <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
                    </button>
                </div>
            </div>

            <motion.dl className="ab-facts" {...rise(2)}>
                {FACTS.map((f) => (
                    <div key={f.label} className="ab-fact">
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                    </div>
                ))}
            </motion.dl>
        </section>
    );
}

export default MiniBio;
