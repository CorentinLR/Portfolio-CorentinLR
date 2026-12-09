import React, { useEffect, useRef, useState } from 'react';
import { LOGO_PATH, LOGO_VIEWBOX } from './logoPath';

// Écran d'intro : logo CLR au centre, anneau de chargement qui se remplit autour,
// puis à 100 % on « traverse » le logo : il devient une fenêtre sur le site et grossit
// jusqu'à remplir l'écran.
//
// Tout est en SVG vectoriel (fond, logo et découpe) et le zoom est calculé image par image :
// le logo reste net à n'importe quelle taille et l'animation est fluide.
const RADIUS = 92;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const HALF = LOGO_VIEWBOX / 2;

const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MIN_DURATION = reduceMotion ? 600 : 2300; // durée minimale du chargement (ms)
const HOLD_AFTER_FULL = reduceMotion ? 100 : 300; // pause quand l'anneau est plein
const EXIT_DURATION = reduceMotion ? 300 : 800; // durée du zoom à travers le logo
const MAX_ZOOM = 40; // grossissement final du logo
const MAX_WAIT = 7000; // on n'attend jamais la page plus longtemps que ça

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smoothstep = (t) => t * t * (3 - 2 * t);

function IntroLoader({ onDone }) {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState('loading'); // loading → full → exit
    const onDoneRef = useRef(onDone);
    const sectionRef = useRef(null);
    const logoRef = useRef(null);
    const holeRef = useRef(null);

    useEffect(() => {
        onDoneRef.current = onDone;
    }, [onDone]);

    useEffect(() => {
        let raf = 0;
        let shown = 0;
        let loaded = document.readyState === 'complete';
        const timers = [];
        const start = performance.now();

        const onLoad = () => {
            loaded = true;
        };
        window.addEventListener('load', onLoad);
        timers.push(setTimeout(onLoad, MAX_WAIT));

        // Zoom à travers le logo, calculé à chaque image
        const runExit = () => {
            const section = sectionRef.current;
            const hole = holeRef.current;
            const rect = logoRef.current?.getBoundingClientRect();
            if (!section || !hole || !rect) {
                onDoneRef.current?.();
                return;
            }

            // La découpe démarre exactement sur le logo affiché, puis grossit depuis son centre
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const baseScale = rect.width / LOGO_VIEWBOX;
            const place = (zoom) =>
                hole.setAttribute(
                    'transform',
                    `translate(${cx} ${cy}) scale(${baseScale * zoom}) translate(${-HALF} ${-HALF})`
                );
            place(1);
            setPhase('exit');

            const exitStart = performance.now();
            const frame = (now) => {
                const t = Math.min(1, (now - exitStart) / EXIT_DURATION);
                if (!reduceMotion) {
                    // Grossissement exponentiel : vitesse ressentie régulière, départ et arrivée en douceur
                    place(Math.exp(Math.log(MAX_ZOOM) * smoothstep(t)));
                }
                // L'écran se dissout pendant la seconde moitié, quand les lettres sortent de l'écran
                const fade = reduceMotion ? t : Math.max(0, (t - 0.45) / 0.55);
                section.style.opacity = String(1 - smoothstep(fade));

                if (t < 1) {
                    raf = requestAnimationFrame(frame);
                } else {
                    onDoneRef.current?.();
                }
            };
            raf = requestAnimationFrame(frame);
        };

        const tick = (now) => {
            const timeP = easeInOut(Math.min(1, (now - start) / MIN_DURATION));
            // Tant que la page n'a pas fini de charger, l'anneau s'arrête à 90 %
            const target = loaded ? timeP : Math.min(timeP, 0.9);
            shown += (target - shown) * 0.18;
            if (target === 1 && shown > 0.995) shown = 1;
            setProgress(shown);

            if (shown < 1) {
                raf = requestAnimationFrame(tick);
                return;
            }

            setPhase('full');
            timers.push(setTimeout(runExit, HOLD_AFTER_FULL));
        };
        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            timers.forEach(clearTimeout);
            window.removeEventListener('load', onLoad);
        };
    }, []);

    const percent = Math.round(progress * 100);
    const tipAngle = progress * 360;

    return (
        <section
            id="intro-overlay"
            ref={sectionRef}
            className={`intro-loader is-${phase}`}
            role="status"
            aria-live="polite"
            aria-label={`Chargement du portfolio : ${percent} %`}
        >
            {/* Fond de l'intro, percé par le logo au moment du zoom */}
            <svg className="intro-loader-bg" aria-hidden="true">
                <defs>
                    <radialGradient id="intro-bg-gradient" cx="50%" cy="50%" r="75%">
                        <stop offset="0%" stopColor="#eef2ff" />
                        <stop offset="100%" stopColor="#dbeafe" />
                    </radialGradient>
                    <mask id="intro-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                        <rect width="100%" height="100%" fill="#fff" />
                        <path
                            ref={holeRef}
                            d={LOGO_PATH}
                            fillRule="evenodd"
                            fill="#000"
                            display={phase === 'exit' ? 'inline' : 'none'}
                        />
                    </mask>
                </defs>
                <rect width="100%" height="100%" fill="url(#intro-bg-gradient)" mask="url(#intro-hole)" />
            </svg>

            <div className="intro-loader-glow" aria-hidden="true"></div>

            <div className="intro-loader-center">
                <div className="intro-loader-ring">
                    <svg className="intro-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
                        <circle className="intro-ring-track" cx="110" cy="110" r={RADIUS} />
                        <circle
                            className="intro-ring-fill"
                            cx="110"
                            cy="110"
                            r={RADIUS}
                            strokeDasharray={CIRCUMFERENCE}
                            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                        />
                    </svg>
                    {/* Petite lueur en bout d'anneau */}
                    <span
                        className="intro-ring-tip"
                        style={{ transform: `rotate(${tipAngle}deg)` }}
                        aria-hidden="true"
                    >
                        <span></span>
                    </span>
                    <svg
                        ref={logoRef}
                        className="intro-loader-logo"
                        viewBox={`0 0 ${LOGO_VIEWBOX} ${LOGO_VIEWBOX}`}
                        role="img"
                        aria-label="Logo Corentin Le Roux"
                    >
                        <path d={LOGO_PATH} fillRule="evenodd" />
                    </svg>
                </div>

                <div className="intro-loader-text" aria-hidden="true">
                    <span className="intro-loader-kicker">Portfolio</span>
                    <span className="intro-loader-name">Corentin Le Roux</span>
                </div>
            </div>

            <div className="intro-loader-footer" aria-hidden="true">
                <span>Chargement</span>
                <span className="intro-loader-count">
                    {String(percent).padStart(3, '0')}
                    <small>%</small>
                </span>
            </div>
        </section>
    );
}

export default IntroLoader;
