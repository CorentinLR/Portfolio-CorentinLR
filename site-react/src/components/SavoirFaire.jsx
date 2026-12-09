import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMG = import.meta.env.BASE_URL + 'image/';

const DOMAINS = [
    { id: 'all', label: 'Tout', icon: 'fa-border-all' },
    { id: 'design', label: 'Design', icon: 'fa-pen-nib' },
    { id: 'web', label: 'Web', icon: 'fa-code' },
    { id: 'video', label: 'Audiovisuel', icon: 'fa-clapperboard' },
];

// L'id de chaque carte est conservé : les liens du hero (AFFINITY, DAVINCI, VSCODE) pointent dessus
const SKILLS = [
    {
        id: 'card_affinity_grid',
        domain: 'design',
        name: 'Affinity Designer',
        category: 'Design vectoriel',
        logo: 'affinity designer logo.webp',
        color: '#1b72be',
        tags: [
            { icon: 'fa-shapes', label: 'Logos' },
            { icon: 'fa-image', label: 'Affiches' },
            { icon: 'fa-swatchbook', label: 'Charte' },
        ],
    },
    {
        id: 'card_photo_grid',
        domain: 'design',
        name: 'Affinity Photo',
        category: 'Retouche & compositing',
        logo: 'logo_affinity_photo.webp',
        color: '#7e4dd2',
        tags: [
            { icon: 'fa-scissors', label: 'Détourage' },
            { icon: 'fa-palette', label: 'Couleur' },
            { icon: 'fa-wand-magic-sparkles', label: 'Retouche' },
        ],
    },
    {
        id: 'card_vscode_grid',
        domain: 'web',
        name: 'VS Code',
        category: 'Développement web',
        logo: 'visual_studio_code.webp',
        color: '#0a7acc',
        tags: [
            { icon: 'fa-brands fa-html5', label: 'HTML / CSS' },
            { icon: 'fa-brands fa-js', label: 'JavaScript' },
            { icon: 'fa-brands fa-react', label: 'React' },
        ],
    },
    {
        id: 'card_davinci_grid',
        domain: 'video',
        name: 'DaVinci Resolve',
        category: 'Montage & étalonnage',
        logo: 'DaVinci_Resolve_Studio.webp',
        color: '#e0632a',
        tags: [
            { icon: 'fa-scissors', label: 'Montage' },
            { icon: 'fa-droplet', label: 'Étalonnage' },
            { icon: 'fa-wave-square', label: 'Son' },
        ],
    },
    {
        id: 'card_camera_grid',
        domain: 'video',
        name: 'Photographie',
        category: 'Prise de vue',
        logo: 'appareil_photo.webp',
        color: '#334e7a',
        tags: [
            { icon: 'fa-crop-simple', label: 'Cadrage' },
            { icon: 'fa-sun', label: 'Lumière' },
            { icon: 'fa-camera', label: 'Studio' },
        ],
    },
    {
        id: 'card_video_grid',
        domain: 'video',
        name: 'Tournage vidéo',
        category: 'Captation & mise en scène',
        logo: 'caméra-Photoroom.webp',
        color: '#d63a5a',
        tags: [
            { icon: 'fa-film', label: 'Plans' },
            { icon: 'fa-microphone', label: 'Prise de son' },
            { icon: 'fa-book-open', label: 'Scénario' },
        ],
    },
];

function SavoirFaire() {
    const [domain, setDomain] = useState('all');

    // Les liens du hero vers une carte précise réaffichent tous les outils
    useEffect(() => {
        const showAll = () => setDomain('all');
        window.addEventListener('showAllSkills', showAll);
        return () => window.removeEventListener('showAllSkills', showAll);
    }, []);
    const visible = SKILLS.filter((s) => domain === 'all' || s.domain === domain);

    return (
        <div className="container-fluid" id="savoir_faire">
            <div className="section-header">
                <div className="section-tag">
                    <span className="section-tag-num">03</span>
                    <span className="section-tag-sep">//</span>
                    <span className="section-tag-name">TECHNIQUE</span>
                </div>
                <h1 className="section-main-title" id="titre_savoir_faire">COMPÉTENCES</h1>
                <p className="section-description">
                    Mes outils du quotidien pour concevoir, monter et développer.
                </p>
            </div>

            {/* Filtres dans une pilule, comme la barre de navigation */}
            <div className="tools-tabs" role="tablist" aria-label="Filtrer les compétences par domaine">
                {DOMAINS.map((d) => {
                    const count = d.id === 'all' ? SKILLS.length : SKILLS.filter((s) => s.domain === d.id).length;
                    const active = domain === d.id;
                    return (
                        <button
                            key={d.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            className={`tools-tab ${active ? 'is-active' : ''}`}
                            onClick={() => setDomain(d.id)}
                        >
                            {active && (
                                <motion.span
                                    layoutId="tools-tab-indicator"
                                    className="tools-tab-indicator"
                                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                />
                            )}
                            <i className={`fa-solid ${d.icon}`} aria-hidden="true"></i>
                            <span>{d.label}</span>
                            <span className="tools-tab-count">{count}</span>
                        </button>
                    );
                })}
            </div>

            {/* Cartes outils : même style que les cartes du Parcours (numéro pâle, méta en bleu, titre Oswald) */}
            <motion.div layout className="tools-grid">
                <AnimatePresence mode="popLayout">
                    {visible.map((s, index) => (
                        <motion.article
                            key={s.id}
                            id={s.id}
                            layout
                            className="tool"
                            style={{ '--sk': s.color }}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span className="tool-num" aria-hidden="true">
                                {String(SKILLS.indexOf(s) + 1).padStart(2, '0')}
                            </span>

                            <div className="tool-head">
                                <div className="tool-logo">
                                    <img src={IMG + s.logo} alt="" loading="lazy" decoding="async" />
                                </div>
                                <span className="tool-cat">{s.category}</span>
                            </div>

                            <h3 className="tool-name">
                                <i className="fa-solid fa-arrow-right tool-arrow" aria-hidden="true"></i>
                                {s.name}
                            </h3>

                            <ul className="tool-tags">
                                {s.tags.map((t) => (
                                    <li key={t.label}>
                                        <i
                                            className={t.icon.includes('fa-brands') ? t.icon : `fa-solid ${t.icon}`}
                                            aria-hidden="true"
                                        ></i>
                                        {t.label}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}

export default SavoirFaire;
