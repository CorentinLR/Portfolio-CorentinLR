import React, { useState } from 'react';
import { motion } from 'framer-motion';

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

    return (
        <div className="container-fluid mt-5 mb-5 space-y-20">
            <motion.div
                className="contact-card-block"
                id="contact"
                initial={{ opacity: 0, scale: 0.95, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className="section-header contact-card-header">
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

                <div className="contact-status-wrapper">
                    <span className="contact-status-dot"></span>
                    <span>Disponible pour stage & alternance 2026</span>
                </div>

                <div className="contact-content">
                    {status === 'activation' ? (
                        <motion.div
                            className="cform-success cform-activation"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            role="status"
                        >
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
                        <motion.div
                            className="cform-success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            role="status"
                        >
                            <div className="cform-success-icon"><i className="fa-solid fa-paper-plane"></i></div>
                            <h3>Message envoyé !</h3>
                            <p>Merci, je vous réponds au plus vite.</p>
                            <button type="button" className="cform-link-btn" onClick={() => setStatus('idle')}>
                                Envoyer un autre message
                            </button>
                        </motion.div>
                    ) : (
                        <form className="cform" onSubmit={handleSubmit}>
                            <fieldset className="cform-subjects">
                                <legend className="cform-label">Vous me contactez pour…</legend>
                                <div className="cform-chips">
                                    {SUBJECTS.map((s) => (
                                        <label key={s.id} className={`cform-chip ${form.subject === s.id ? 'active' : ''}`}>
                                            <input
                                                type="radio"
                                                name="subject"
                                                value={s.id}
                                                checked={form.subject === s.id}
                                                onChange={update('subject')}
                                            />
                                            <i className={`fa-solid ${s.icon}`}></i>
                                            <span>{s.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <div className="cform-row">
                                <div className="cform-field">
                                    <label className="cform-label" htmlFor="cform-name">Nom</label>
                                    <div className="cform-input-wrap">
                                        <i className="fa-solid fa-user"></i>
                                        <input
                                            id="cform-name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            placeholder="Votre nom"
                                            value={form.name}
                                            onChange={update('name')}
                                        />
                                    </div>
                                </div>
                                <div className="cform-field">
                                    <label className="cform-label" htmlFor="cform-email">E-mail</label>
                                    <div className="cform-input-wrap">
                                        <i className="fa-solid fa-at"></i>
                                        <input
                                            id="cform-email"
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
                            </div>

                            <div className="cform-field">
                                <label className="cform-label" htmlFor="cform-message">Message</label>
                                <textarea
                                    id="cform-message"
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
                                        <i className="fa-solid fa-circle-notch fa-spin"></i>
                                        <span>Envoi…</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Envoyer le message</span>
                                        <i className="fa-solid fa-paper-plane"></i>
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    <div className="contact-divider">
                        <span>OU RETROUVEZ-MOI SUR</span>
                    </div>

                    <div id="reseaux_sociaux">
                        <a href="https://www.linkedin.com/in/corentin-le-roux-79219a33b/" target="_blank" rel="noreferrer" className="social-btn linkedin">
                            <i className="fa-brands fa-linkedin"></i>
                            <span>LinkedIn</span>
                        </a>
                        <a href="https://www.instagram.com/corentin__lrx/" target="_blank" rel="noreferrer" className="social-btn instagram">
                            <i className="fa-brands fa-instagram"></i>
                            <span>Instagram</span>
                        </a>
                    </div>
                </div>

                <div className="contact-footer">
                    <a href={import.meta.env.BASE_URL + "CV_CorentinLeRoux.pdf"} target="_blank" rel="noopener noreferrer" className="cv-btn">
                        <div className="cv-icon"><i className="fa-solid fa-file-pdf"></i></div>
                        <div className="cv-text">
                            <h4>Télécharger mon CV complet</h4>
                            <span>Format PDF • Mis à jour 2026</span>
                        </div>
                        <i className="fa-solid fa-arrow-right-long arrow-icon"></i>
                    </a>
                </div>
            </motion.div>

            <div className="text-center text-muted mt-5 pb-4 footer-legal">
                <small>© {new Date().getFullYear()} Corentin Le Roux • Portfolio Créatif MMI. Tous droits réservés.</small>
            </div>
        </div>
    );
}

export default Contact;
