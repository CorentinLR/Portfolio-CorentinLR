import React, { useEffect, useRef, useState } from 'react';
import Navigation from './components/Navigation';
import IntroLoader from './components/IntroLoader';
import MiniBio from './components/MiniBio';
import Parcours from './components/Parcours';
import SavoirFaire from './components/SavoirFaire';
import Projets from './components/Projets';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ScrollLine from './components/ScrollLine';

function Home() {
    const [introVisible, setIntroVisible] = useState(() => {
        return sessionStorage.getItem('introSeen') !== 'true';
    });
    const [isBtnVisible, setIsBtnVisible] = useState(false);
    const flowRef = useRef(null);

    // Handle Scroll to Top Click: scrolls back to Mini-Bio section
    const handleScrollToTop = () => {
        const miniBio = document.getElementById('mini_bio');
        if (miniBio) {
            miniBio.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Scroll listener for "Scroll to Top" button visibility
    useEffect(() => {
        const handleScroll = () => {
            if (introVisible) {
                setIsBtnVisible(false);
                return;
            }

            const miniBio = document.getElementById('mini_bio');
            const threshold = miniBio ? (miniBio.offsetTop + miniBio.clientHeight * 0.35) : 300;

            // Show button once the user scrolls past mini-bio
            if (window.scrollY > threshold) {
                setIsBtnVisible(true);
            } else {
                setIsBtnVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [introVisible]);

    // Fin de l'écran de chargement : on entre sur le site
    const handleIntroDone = () => {
        setIntroVisible(false);
        sessionStorage.setItem('introSeen', 'true');
        document.body.style.overflow = 'auto';
    };

    useEffect(() => {
        if (introVisible) {
            document.body.style.overflow = 'hidden';
            setIsBtnVisible(false);
        }
    }, [introVisible]);

    return (
        <>
            {introVisible && <IntroLoader onDone={handleIntroDone} />}

            <Navigation />

            {/* Toutes les sections, avec la ligne qui serpente derrière */}
            <div className="home-flow" ref={flowRef}>
            <ScrollLine containerRef={flowRef} />
            <MiniBio />

            {/* Reordered to match index_test.html order: Projets, SavoirFaire, Parcours, Experience, Contact */}
            <div id="projets_experiences">
                <Projets />
            </div>

            <SavoirFaire />
            <Parcours />
            <Experience />
            <Contact />
            </div>

            {/* Bouton pour remonter à la section Mini-Bio */}
            <button
                type="button"
                className={`btn-scroll-up ${isBtnVisible ? '' : 'hidden'}`}
                onClick={handleScrollToTop}
                style={{ border: 'none', cursor: 'pointer' }}
                aria-label="Remonter à la section Mini-Bio"
                title="Remonter à la Mini-Bio"
            >
                <i className="fa-solid fa-arrow-up"></i>
            </button>
        </>
    );
}

export default Home;
