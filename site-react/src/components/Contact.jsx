import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Marquee from './Marquee';

// Les messages sont envoyés par FormSubmit (service gratuit, sans serveur) vers cette adresse.
// Au tout premier envoi, FormSubmit envoie un mail de confirmation : il faut cliquer une fois sur le lien.
const CONTACT_EMAIL = 'corentinlr10@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const SEND_TIMEOUT_MS = 45000;

const SUBJECTS = [
    { id: 'stage', label: 'Stage', icon: 'fa-briefcase' },
    { id: 'alternance', label: 'Alternance', icon: 'fa-graduation-cap' },
    { id: 'projet', label: 'Projet créatif', icon: 'fa-wand-magic-sparkles' },
    { id: 'autre', label: 'Autre', icon: 'fa-comment-dots' },
];

const EMPTY_FORM = { name: '', email: '', message: '', subject: 'stage', website: '' };

function Contact() {
    const [form, setForm] = useState(EMPTY_FORM);
    const [status, setStatus] = useState('idle'); // idle | sending | success | activation | error
    const [errorKind, setErrorKind] = useState('failed'); // failed | timeout

    const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status === 'sending') return;
        // Champ piège invisible : rempli uniquement par les robots
        if (form.website) {
            setStatus('success');
            return;
        }

        setStatus('sending');
        const subjectLabel = SUBJECTS.find((s) => s.id === form.subject)?.label ?? 'Contact';

        // FormData = requête « simple » : pas de requête CORS préalable, donc un seul aller-retour
        // vers FormSubmit (qui peut être lent) au lieu de deux.
        const body = new FormData();
        body.append('Nom', form.name);
        body.append('Email', form.email);
        body.append('Sujet', subjectLabel);
        body.append('Message', form.message);
        body.append('_replyto', form.email);
        body.append('_subject', `Portfolio — ${subjectLabel} — ${form.name}`);
        body.append('_template', 'table');

        // Ne jamais laisser le bouton tourner indéfiniment
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body,
                signal: controller.signal,
            });
            const data = await res.json().catch(() => ({}));
            const failed = !res.ok || data.success === 'false' || data.success === false;

            // Premier envoi : FormSubmit envoie un lien d'activation à l'adresse de réception
            if (failed && /activat/i.test(data.message || '')) {
                setStatus('activation');
                return;
            }
            if (failed) throw new Error(data.message || 'send failed');

            setStatus('success');
            setForm(EMPTY_FORM);
        } catch (err) {
            setErrorKind(err?.name === 'AbortError' ? 'timeout' : 'failed');
            setStatus('error');
        } finally {
            clearTimeout(timer);
        }
    };

    const BASE = import.meta.env.BASE_URL;
    // Moyens de me joindre, présentés comme la liste des projets
    const CHANNELS = [
        { id: 'mail', label: 'E-mail', meta: CONTACT_EMAIL, icon: 'fa-solid fa-envelope', href: `mailto:${CONTACT_EMAIL}` },
        { id: 'linkedin', label: 'LinkedIn', meta: 'Corentin Le Roux', icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/corentin-le-roux-79219a33b/', external: true },
        { id: 'instagram', label: 'Instagram', meta: '@corentin__lrx', icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/corentin__lrx/', external: true },
        { id: 'cv', label: 'Mon CV', meta: 'PDF · Mis à jour 2026', icon: 'fa-solid fa-file-arrow-down', href: BASE + 'CV_CorentinLeRoux.pdf', external: true },
    ];

    return (
        <div className="container-fluid contact-section" id="contact">
            <div className="section-header">
                <div className="section-tag">
                    <span className="section-tag-num">06</span>
                    <span className="section-tag-sep">//</span>
                    <span className="section-tag-name">CONTACT & ÉCHANGE</span>
                </div>
                <h1 className="section-main-title" id="contact_h1">ME CONTACTER</h1>
                <p className="section-description">
                    Une opportunité de stage, d'alternance ou un projet créatif à concrétiser ? Écrivez-moi directement ici !
                </p>
            </div>

            {/* Bandeau défilant, comme celui des réalisations */}
            <Marquee
                className="contact-marquee"
                words={['Stage 2026', 'Alternance', 'Projets créatifs', 'LinkedIn', 'Instagram']}
            />

            <div className="reach">
                {/* Colonne gauche : accroche + moyens de contact */}
                <motion.div
                    className="reach-side"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="reach-status">
                        <span className="reach-status-dot"></span>
                        Disponible pour stage & alternance 2026
                    </div>

                    <p className="reach-pitch">
                        Une idée, une mission,<br /><span>une question ?</span>
                    </p>
                    <p className="reach-sub">Je réponds en général sous 48 h.</p>

                    <ul className="reach-list">
                        {CHANNELS.map((c, i) => (
                            <li key={c.id}>
                                <a
                                    className="reach-row"
                                    href={c.href}
                                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                >
                                    <span className="reach-num">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="reach-icon"><i className={c.icon} aria-hidden="true"></i></span>
                                    <span className="reach-text">
                                        <span className="reach-label">{c.label}</span>
                                        <span className="reach-meta">{c.meta}</span>
                                    </span>
                                    <span className="reach-go" aria-hidden="true">
                                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                                        </svg>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Colonne droite : formulaire dans une carte, comme les cartes du Parcours */}
                <motion.div
                    className="reach-card"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="reach-card-num" aria-hidden="true">@</span>

                    {status === 'activation' ? (
                        <motion.div className="cform-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} role="status">
                            <div className="cform-success-icon"><i className="fa-solid fa-envelope-circle-check"></i></div>
                            <h3>Formulaire à activer</h3>
                            <p>
                                Un mail d'activation a été envoyé à l'adresse de réception.
                                Une fois le lien cliqué, les messages arriveront normalement.
                            </p>
                            <button type="button" className="cform-link-btn" onClick={() => setStatus('idle')}>
                                Revenir au formulaire
                            </button>
                        </motion.div>
                    ) : status === 'success' ? (
                        <motion.div className="cform-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} role="status">
                            <div className="cform-success-icon"><i className="fa-solid fa-paper-plane"></i></div>
                            <h3>Message envoyé !</h3>
                            <p>Merci, je vous réponds au plus vite.</p>
                            <button type="button" className="cform-link-btn" onClick={() => setStatus('idle')}>
                                Envoyer un autre message
                            </button>
                        </motion.div>
                    ) : (
                        <form className="cform" onSubmit={handleSubmit}>
                            <div className="cform-head">
                                <span className="cform-kicker">Formulaire</span>
                                <h3 className="cform-title">Écrivez-moi</h3>
                            </div>

                            <fieldset className="cform-subjects">
                                <legend className="cform-label">Vous me contactez pour…</legend>
                                <div className="cform-pill">
                                    {SUBJECTS.map((s) => {
                                        const active = form.subject === s.id;
                                        return (
                                            <label key={s.id} className={`cform-opt ${active ? 'is-active' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="subject"
                                                    value={s.id}
                                                    checked={active}
                                                    onChange={update('subject')}
                                                />
                                                {active && (
                                                    <motion.span
                                                        layoutId="cform-indicator"
                                                        className="cform-indicator"
                                                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                                    />
                                                )}
                                                <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                                                <span>{s.label}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            <div className="cform-row">
                                <div className="cform-field">
                                    <label className="cform-label" htmlFor="cform-name">Nom</label>
                                    <input
                                        id="cform-name"
                                        className="cform-input"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        placeholder="Votre nom"
                                        value={form.name}
                                        onChange={update('name')}
                                    />
                                </div>
                                <div className="cform-field">
                                    <label className="cform-label" htmlFor="cform-email">E-mail</label>
                                    <input
                                        id="cform-email"
                                        className="cform-input"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        inputMode="email"
                                        placeholder="vous@exemple.fr"
                                        value={form.email}
                                        onChange={update('email')}
                                    />
                                </div>
                            </div>

                            <div className="cform-field">
                                <label className="cform-label" htmlFor="cform-message">Message</label>
                                <textarea
                                    id="cform-message"
                                    className="cform-input"
                                    required
                                    rows={5}
                                    minLength={10}
                                    placeholder="Bonjour Corentin, …"
                                    value={form.message}
                                    onChange={update('message')}
                                />
                            </div>

                            {/* Piège à robots, invisible pour les visiteurs */}
                            <input
                                type="text"
                                name="website"
                                className="cform-honeypot"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                value={form.website}
                                onChange={update('website')}
                            />

                            {status === 'error' && (
                                <p className="cform-error" role="alert">
                                    <i className="fa-solid fa-triangle-exclamation"></i>
                                    {errorKind === 'timeout'
                                        ? "Le service d'envoi met trop de temps à répondre."
                                        : "Oups, l'envoi a échoué."}{' '}
                                    Réessayez ou écrivez-moi à{' '}
                                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                                </p>
                            )}

                            {status === 'sending' && (
                                <p className="cform-hint" role="status">
                                    L'envoi peut prendre quelques secondes…
                                </p>
                            )}

                            <button type="submit" className="cform-submit" disabled={status === 'sending'}>
                                {status === 'sending' ? (
                                    <>
                                        <span>Envoi…</span>
                                        <span className="cform-submit-icon"><i className="fa-solid fa-circle-notch fa-spin"></i></span>
                                    </>
                                ) : (
                                    <>
                                        <span>Envoyer le message</span>
                                        <span className="cform-submit-icon">
                                            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                                            </svg>
                                        </span>
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>

            <footer className="contact-end">
                <span>© {new Date().getFullYear()} Corentin Le Roux</span>
                <span className="contact-end-sep">//</span>
                <span>Portfolio créatif MMI</span>
            </footer>
        </div>
    );
}

export default Contact;
