import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const sections = [
    { id: 'hero-scrolly', label: 'Accueil', icon: 'fa-house' },
    { id: 'mini_bio', label: 'À propos', icon: 'fa-user' },
    { id: 'projets_experiences', label: 'Réalisations', icon: 'fa-folder-open' },
    { id: 'savoir_faire', label: 'Compétences', icon: 'fa-sliders' },
    { id: 'parcours', label: 'Parcours', icon: 'fa-graduation-cap' },
    { id: 'experiences', label: 'Expériences', icon: 'fa-briefcase' },
    { id: 'contact', label: 'Contact', icon: 'fa-paper-plane' },
];

// Liens de la barre du haut (ordinateur), dans l'ordre de la page
const desktopLinks = [
    { id: 'mini_bio', label: 'À propos' },
    { id: 'projets_experiences', label: 'Réalisations' },
    { id: 'savoir_faire', label: 'Compétences' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'experiences', label: 'Expériences' },
];

function Navigation({ isHeroVisible: propIsHeroVisible }) {
    const location = useLocation();
    const navigate = useNavigate();
    const isHomePage = location.pathname === '/';
    const [localIsHeroVisible, setLocalIsHeroVisible] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleShow = () => {
            setLocalIsHeroVisible(true);
        };
        const handleHide = () => {
            setLocalIsHeroVisible(false);
        };

        window.addEventListener('showHero', handleShow);
        window.addEventListener('hideHero', handleHide);

        return () => {
            window.removeEventListener('showHero', handleShow);
            window.removeEventListener('hideHero', handleHide);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 120);
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Section actuellement à l'écran, pour surligner le bon lien de la barre
    const [activeId, setActiveId] = useState(null);

    useEffect(() => {
        if (!isHomePage) {
            setActiveId(null);
            return undefined;
        }
        let raf = 0;
        const detect = () => {
            raf = 0;
            const hero = document.getElementById('hero-scrolly');
            const heroShown = hero && !hero.classList.contains('hero-hidden') && hero.clientHeight > 0;
            if (heroShown && window.scrollY < 120) {
                setActiveId(null);
                return;
            }
            const probe = window.innerHeight * 0.35;
            const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
            let current = null;
            for (const { id } of [...desktopLinks, { id: 'contact' }]) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= probe) current = id;
            }
            setActiveId(nearBottom ? 'contact' : current);
        };
        const onChange = () => {
            if (!raf) raf = requestAnimationFrame(detect);
        };
        detect();
        window.addEventListener('scroll', onChange, { passive: true });
        window.addEventListener('resize', onChange);
        window.addEventListener('hideHero', onChange);
        window.addEventListener('showHero', onChange);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onChange);
            window.removeEventListener('resize', onChange);
            window.removeEventListener('hideHero', onChange);
            window.removeEventListener('showHero', onChange);
        };
    }, [isHomePage]);

    // Bouton « Revoir l'introduction » à côté du logo : visible tant qu'on n'a pas dépassé la mini-bio
    const [isOnMiniBio, setIsOnMiniBio] = useState(false);

    useEffect(() => {
        if (!isHomePage) {
            setIsOnMiniBio(false);
            return undefined;
        }
        let raf = 0;
        const check = () => {
            raf = 0;
            const bio = document.getElementById('mini_bio');
            setIsOnMiniBio(!!bio && bio.getBoundingClientRect().bottom > 120);
        };
        const onChange = () => {
            if (!raf) raf = requestAnimationFrame(check);
        };
        check();
        window.addEventListener('scroll', onChange, { passive: true });
        window.addEventListener('resize', onChange);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onChange);
            window.removeEventListener('resize', onChange);
        };
    }, [isHomePage]);

    const effectiveHeroVisible = propIsHeroVisible !== undefined ? propIsHeroVisible : localIsHeroVisible;
    const showReplayIntro = isHomePage && !effectiveHeroVisible && isOnMiniBio;
    const isBlueLogo = !isHomePage || !effectiveHeroVisible;

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsMenuOpen(false);
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    const handleSectionSelect = (id) => {
        setIsMenuOpen(false);

        if (!isHomePage) {
            navigate('/');
            window.setTimeout(() => scrollToSectionAfterHero(id), 150);
            return;
        }

        if (id === 'hero-scrolly') {
            window.dispatchEvent(new CustomEvent('showHero'));
            window.scrollTo({ top: 0, behavior: 'smooth' });
            document.getElementById('hero-scrolly')?.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        scrollToSectionAfterHero(id);
    };

    const scrollToSectionAfterHero = (id) => {
        const hero = document.getElementById('hero-scrolly');
        const target = document.getElementById(id);

        if (!target) return;
        if (!hero || hero.classList.contains('hero-hidden')) {
            target.scrollIntoView({ behavior: 'smooth' });
            return;
        }

        let fallbackTimer;
        const finishScroll = () => {
            window.clearTimeout(fallbackTimer);
            hero.removeEventListener('transitionend', handleTransitionEnd);
            target.scrollIntoView({ behavior: 'smooth' });
        };
        const handleTransitionEnd = (event) => {
            if (event.target === hero && event.propertyName === 'height') finishScroll();
        };

        hero.addEventListener('transitionend', handleTransitionEnd);
        fallbackTimer = window.setTimeout(finishScroll, 750);
        window.dispatchEvent(new CustomEvent('hideHero'));
    };

    return (
        <>
            {/* Barre du haut (ordinateur) : liens dans une pilule centrale + bouton contact */}
            <nav className={`topbar ${isBlueLogo ? 'is-light' : ''}`} aria-label="Navigation principale">
                <ul className="topbar-pill">
                    {desktopLinks.map((link) => {
                        const isActive = activeId === link.id;
                        return (
                            <li key={link.id}>
                                <button
                                    type="button"
                                    className={`topbar-link ${isActive ? 'is-active' : ''}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    onClick={() => handleSectionSelect(link.id)}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="topbar-indicator"
                                            className="topbar-indicator"
                                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                        />
                                    )}
                                    <span className="topbar-label">{link.label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <button
                    type="button"
                    className={`topbar-cta ${activeId === 'contact' ? 'is-active' : ''}`}
                    onClick={() => handleSectionSelect('contact')}
                >
                    Me contacter
                    <span className="topbar-cta-icon" aria-hidden="true">
                        {/* Flèche en SVG : centrée exactement (l'icône de police avait un décalage vertical) */}
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                        </svg>
                    </span>
                </button>
            </nav>

            <button
                type="button"
                className={`topbar-replay ${showReplayIntro ? 'is-visible' : ''}`}
                onClick={() => window.dispatchEvent(new CustomEvent('showHero'))}
                tabIndex={showReplayIntro ? 0 : -1}
                aria-hidden={!showReplayIntro}
            >
                <i className="fa-solid fa-rotate-left" aria-hidden="true"></i>
                <span>Revoir l'introduction</span>
            </button>

            <div id="logo_clr" className={`${isBlueLogo ? 'logo-blue' : ''} ${isScrolled ? 'mobile-logo-hidden' : ''}`}>
                <Link
                    to="/"
                    aria-label="Retour à l’accueil"
                    onClick={() => {
                        window.dispatchEvent(new CustomEvent('showHero'));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        document.getElementById('hero-scrolly')?.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                >
                    <img src={import.meta.env.BASE_URL + "image/logo_CLR2_blanc.webp"} className="logo-img white" alt="" aria-hidden="true" decoding="async" />
                    <img src={import.meta.env.BASE_URL + "image/logo_CLR2_blanc.webp"} className="logo-img blue" alt="" aria-hidden="true" decoding="async" />
                </Link>
            </div>

            <button
                type="button"
                className={`mobile-menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
            >
                <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true"></i>
            </button>

            {isMenuOpen && (
                <div className="mobile-menu-backdrop" onClick={() => setIsMenuOpen(false)}>
                    <nav
                        id="mobile-navigation"
                        className="mobile-menu-panel"
                        aria-label="Navigation principale"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mobile-menu-heading">
                            <span>Navigation</span>
                            <span className="mobile-menu-caption">PORTFOLIO · CORENTIN LE ROUX</span>
                        </div>
                        <ul className="mobile-menu-list">
                            {sections.map((section) => (
                                <li key={section.id}>
                                    <button type="button" onClick={() => handleSectionSelect(section.id)}>
                                        <i className={`fa-solid ${section.icon}`} aria-hidden="true"></i>
                                        <span>{section.label}</span>
                                        <i className="fa-solid fa-arrow-right mobile-menu-arrow" aria-hidden="true"></i>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <Link
                            to="/projets"
                            className="mobile-menu-projects"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Toutes mes réalisations
                            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        </Link>
                    </nav>
                </div>
            )}
        </>
    );
}

export default Navigation;
