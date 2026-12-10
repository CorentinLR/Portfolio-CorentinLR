import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Progression du BUT MMI (septembre 2024 → juin 2027), calculée à partir de la date du jour
const MMI_START = new Date(2024, 8, 1);
const MMI_END = new Date(2027, 5, 30);
const mmiProgress = Math.min(
    100,
    Math.max(0, Math.round(((Date.now() - MMI_START) / (MMI_END - MMI_START)) * 100))
);
const mmiYear = Math.min(3, Math.max(1, Math.ceil(mmiProgress / (100 / 3))));

// Dans l'ordre chronologique : N°1 = la plus ancienne
const STEPS = [
    {
        dates: 'Juin 2023',
        place: 'Saint-Brieuc',
        title: 'Bac STI2D',
        role: 'Option SIN — Lycée Chaptal',
        desc: 'Ma première vraie découverte de la programmation et du numérique.',
    },
    {
        dates: 'Sept. 2023 → Juin 2024',
        place: 'Lannion',
        title: 'BUT R&T',
        role: 'Réseaux & Télécoms — 1re année validée',
        desc: 'Des bases solides en réseaux et systèmes avant ma réorientation vers le multimédia.',
    },
    {
        dates: 'Sept. 2024 → Juin 2027',
        place: 'Lannion',
        title: 'BUT MMI',
        role: "Métiers du Multimédia et de l'Internet",
        desc: 'Audiovisuel, design graphique et développement web réunis dans une même formation.',
        current: true,
    },
];

const WORD = 'formation';
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Une lettre du mot géant : elle monte du bas pendant que le bloc arrive à l'écran,
// puis s'allume en bleu quand la vague passe
function Letter({ char, index, progress, enter }) {
    const n = WORD.length;

    const y = useTransform(enter, (e) => {
        const inT = clamp01((e - index * 0.04) / 0.6);
        const ease = 1 - Math.pow(1 - inT, 3);
        return `${(1 - ease) * 110}%`;
    });

    // La vague de couleur traverse le mot de droite à gauche
    const glow = useTransform(progress, (p) => {
        const t = clamp01((p - 0.02) / 0.9);
        const center = n + 1.5 - t * (n + 4);
        return clamp01(1 - Math.abs(center - index) / 2.4);
    });

    return (
        <span className="edu-letter-mask">
            <motion.span className="edu-letter" style={{ y }}>
                {char}
                <motion.span className="edu-letter-fill" style={{ opacity: glow }} aria-hidden="true">
                    {char}
                </motion.span>
            </motion.span>
        </span>
    );
}

function Parcours() {
    const scrollRef = useRef(null);
    const panelRef = useRef(null);
    const trackRef = useRef(null);

    const progress = useMotionValue(0);
    const enter = useMotionValue(0);
    const trackX = useMotionValue(0);

    // Le panneau reste épinglé pendant qu'on fait défiler la grande zone qui le contient :
    // la progression (0 → 1) pilote le mot et le passage des cartes.
    useEffect(() => {
        let raf = 0;
        const measure = () => {
            raf = 0;
            const wrap = scrollRef.current;
            const panel = panelRef.current;
            const track = trackRef.current;
            if (!wrap || !panel || !track) return;

            const { top, height } = wrap.getBoundingClientRect();
            const distance = height - window.innerHeight;
            const p = distance > 0 ? clamp01(-top / distance) : 0;
            progress.set(p);

            // Les lettres montent pendant que le bloc arrive à l'écran (pas de panneau vide au début)
            const vh = window.innerHeight;
            enter.set(clamp01((vh * 0.85 - top) / (vh * 0.7)));

            // Les cartes défilent de droite à gauche : la première est déjà à l'écran quand le bloc
            // se fige, la dernière y est encore quand il repart (pas de panneau vide à la fin)
            const panelW = panel.clientWidth;
            const trackW = track.scrollWidth;
            const startX = panelW * 0.55;
            const endX = panelW * 0.45 - trackW;
            trackX.set(startX + p * (endX - startX));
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
    }, [progress, enter, trackX]);

    return (
        <div className="container-fluid mt-3" id="parcours">
            <div className="edu-scroll" ref={scrollRef}>
                <div className="edu" ref={panelRef}>
                    {/* Le mot géant, derrière les cartes */}
                    <div className="edu-word" aria-hidden="true">
                        {WORD.split('').map((char, i) => (
                            <Letter key={i} char={char} index={i} progress={progress} enter={enter} />
                        ))}
                    </div>

                    {/* Les cartes qui traversent l'écran */}
                    <motion.ol className="edu-track" ref={trackRef} style={{ x: trackX }}>
                        {STEPS.map((step, index) => (
                            <li
                                key={step.title}
                                className={`edu-card edu-card-${index + 1} ${step.current ? 'is-current' : ''}`}
                            >
                                <div className="edu-kicker">
                                    <span className="edu-kicker-dot" aria-hidden="true"></span>
                                    Formation N°{index + 1}
                                    {step.current && <span className="edu-live">En cours</span>}
                                </div>

                                <h3 className="edu-title">{step.title}</h3>
                                <p className="edu-role">{step.role}</p>

                                <p className="edu-desc">{step.desc}</p>

                                <p className="edu-meta">
                                    <i className="fa-regular fa-calendar" aria-hidden="true"></i>
                                    {step.dates}
                                    <span className="edu-meta-sep">·</span>
                                    <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                                    {step.place}
                                </p>

                                {step.current && (
                                    <div className="edu-progress" aria-label={`Année ${mmiYear} sur 3`}>
                                        <div className="edu-progress-bar">
                                            <span style={{ width: `${mmiProgress}%` }} />
                                        </div>
                                        <span className="edu-progress-label">Année {mmiYear}/3</span>
                                    </div>
                                )}
                            </li>
                        ))}
                    </motion.ol>
                </div>
            </div>
        </div>
    );
}

export default Parcours;
