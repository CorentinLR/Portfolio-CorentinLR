import React from 'react';

// Bandeau défilant sans trou : la piste contient deux moitiés identiques et glisse de -50 %.
// Chaque moitié répète les mots jusqu'à dépasser la largeur des plus grands écrans,
// donc il y a toujours des mots visibles, même au moment où la boucle recommence.
const MIN_WORDS_PER_HALF = 18; // ~18 mots × ~170 px ≈ 3000 px
const SECONDS_PER_WORD = 4.6; // même vitesse quel que soit le nombre de mots

function Marquee({ words, className = '' }) {
    const repeats = Math.max(1, Math.ceil(MIN_WORDS_PER_HALF / words.length));
    const half = Array.from({ length: repeats }, () => words).flat();

    return (
        <div className={`works-marquee ${className}`} aria-hidden="true">
            <div
                className="works-marquee-track"
                style={{ animationDuration: `${half.length * SECONDS_PER_WORD}s` }}
            >
                {[...half, ...half].map((word, i) => (
                    <span key={i}>
                        {word}
                        <i className="fa-solid fa-star-of-life"></i>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default Marquee;
