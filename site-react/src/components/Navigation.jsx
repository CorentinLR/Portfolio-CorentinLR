import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const sections = [
    { id: 'hero-scrolly', label: 'Accueil', icon: 'fa-house' },
    { id: 'mini_bio', label: 'À propos', icon: 'fa-user' },
    { id: 'projets_experiences', label: 'Réalisations', icon: 'fa-folder-open' },
    { id: 'savoir_faire', label: 'Compétences', icon: 'fa-sliders' },
    { id: 'parcours', label: 'Parcours', icon: 'fa-graduation-cap' },
    { id: 'experiences', label: 'Expériences', icon: 'fa-briefcase' },
    { id: 'contact', label: 'Contact', icon: 'fa-paper-plane' },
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

    const effectiveHeroVisible = propIsHeroVisible !== undefined ? propIsHeroVisible : localIsHeroVisible;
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
