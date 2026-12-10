/*
 * Contenu des pages projet (une page par projet mis en avant sur l'accueil).
 *
 * Champs :
 *   slug      adresse de la page : /#/projets/<slug>
 *   kicker    petite ligne au-dessus du titre (catégorie)
 *   meta      lignes d'infos sous le titre ; une ligne sans valeur n'est pas affichée
 *   hero      visuel principal : { type: 'image' | 'video' | 'youtube', src, alt }
 *   intro     phrase d'accroche en grand
 *   steps     étapes numérotées : { title, text, media? } (media : même format que hero)
 *   takeaway  « Ce que j'en retiens » (facultatif)
 *   links     boutons vers les documents / vidéos
 *
 * Les chemins d'images sont relatifs au dossier public/.
 */

export const PROJECT_PAGES = [
    {
        slug: 'interviews',
        title: 'Interviews',
        kicker: 'Audiovisuel',
        cover: 'image/interviews-modified.webp',
        meta: [
            { label: 'Rôle', value: 'Prise de son, éclairage et montage' },
        ],
        hero: { type: 'youtube', src: 'DNacGt-3G5U', alt: 'Série d’interviews' },
        intro: "Une série d'interviews audiovisuelles pour un concept de bar à thèmes : du studio jusqu'au montage final.",
        steps: [
            {
                title: 'Éclairer le studio',
                text: "Mise en place d'un éclairage studio pour donner une image propre et homogène à chaque intervenant.",
            },
            {
                title: 'Soigner le son',
                text: 'Prise de son dédiée pendant les entretiens, pour des voix claires et exploitables au montage.',
            },
            {
                title: 'Un montage dynamique',
                text: "Sélection des meilleures réponses et montage rythmé pour garder l'attention du spectateur.",
                media: { type: 'image', src: 'image/interviews-modified.webp', alt: 'Image extraite des interviews' },
            },
        ],
        links: [{ label: 'Voir les interviews', url: 'https://youtu.be/DNacGt-3G5U', icon: 'fa-brands fa-youtube' }],
    },
    {
        slug: 'audit-alwest-fest',
        title: "Audit A l'West Fest",
        kicker: 'Communication',
        cover: 'image/AWF_Background-modified.webp',
        meta: [
            { label: 'Contexte', value: "Festival MMI de l'IUT de Lannion" },
            { label: 'Rôle', value: 'Audit et stratégie marketing' },
        ],
        hero: { type: 'image', src: 'image/AWF_Background-modified.webp', alt: "Visuel A l'West Fest 2ème édition" },
        intro: "Un dossier d'audit de communication et de stratégie marketing pour le festival MMI de l'IUT de Lannion.",
        steps: [
            {
                title: "Analyser l'existant",
                text: 'Audit de la communication actuelle du festival pour repérer ce qui fonctionne et ce qui peut progresser.',
            },
            {
                title: 'Recommander',
                text: 'Propositions concrètes pour les réseaux sociaux et l’e-mailing, réunies dans un dossier complet.',
            },
            {
                title: 'Un teaser vidéo',
                text: 'Réalisation d’un teaser pour annoncer le festival.',
                media: { type: 'youtube', src: '0emCXXQGf1o', alt: "Teaser A l'West Fest" },
            },
        ],
        links: [
            { label: 'Ouvrir le dossier', url: 'image/pdf/Doc_ALWestFest.pdf', icon: 'fa-solid fa-file-pdf' },
            { label: 'Voir le teaser', url: 'https://youtu.be/0emCXXQGf1o', icon: 'fa-brands fa-youtube' },
        ],
    },
    {
        slug: 'diorama-3d',
        title: 'Diorama 3D',
        kicker: 'Création 3D',
        cover: 'image/diorama_3D-modified.webp',
        meta: [
            { label: 'Thème', value: 'Libre : le circuit de Spa (Formule 1)' },
            { label: 'Contrainte', value: 'Low Poly' },
            { label: 'Outils', value: 'Blender' },
        ],
        hero: { type: 'video', src: 'image/video/animation_blender3D.mp4', alt: 'Animation du diorama 3D' },
        intro: "Le thème était libre. J'ai choisi l'un des tracés les plus emblématiques de la Formule 1 : le circuit de Spa, réinterprété en diorama stylisé sous Blender.",
        steps: [
            {
                title: 'Choisir le virage',
                text: "La scène se concentre sur le virage de l'Eau Rouge, reconnaissable à sa forme en « S » et à ses vibreurs colorés au sol. Je suis parti de photos du vrai circuit.",
                media: { type: 'image', src: 'image/spa_eau_rouge.jpeg', alt: "Photo de référence : le virage de l'Eau Rouge à Spa" },
            },
            {
                title: 'Composer en plans',
                text: "Trois plans donnent de la profondeur et de la verticalité. Au premier plan, quatre monoplaces aux livrées différentes se disputent la trajectoire, serrées pour montrer l'intensité de la course. Derrière, des gradins remplis d'une foule suggérée par des formes simples, et une forêt dense qui rappelle la Belgique.",
                media: { type: 'image', src: 'image/diorama_couleurs.png', alt: 'Le diorama en couleurs dans Blender' },
            },
            {
                title: 'Tout en Low Poly',
                text: 'Voitures, décors, végétation : toute la scène respecte la contrainte du Low Poly. Peu de polygones, pour des silhouettes simples et lisibles. Faites glisser pour passer du modèle brut au rendu final.',
                media: {
                    type: 'compare',
                    before: { src: 'image/diorama_sans_couleurs.png', alt: 'Le diorama en gris, sans couleurs ni lumières', label: 'Vue de travail' },
                    after: { src: 'image/diorama_lumières.png', alt: 'Le diorama rendu avec couleurs et lumières', label: 'Rendu' },
                },
            },
            {
                title: 'Des effets pour la vitesse',
                text: "Pour dynamiser ce style épuré, j'ai ajouté des touches de réalisme : les feux arrière des F1 s'allument, et des particules d'étincelles jaillissent sous les monoplaces pour donner la sensation de frottement et de vitesse.",
                media: { type: 'image', src: 'image/diorama_zoom_lumières.png', alt: 'Gros plan sur les F1 : feux arrière allumés et étincelles' },
            },
            {
                title: 'La lumière',
                text: "Une lumière directionnelle de type « Soleil » crée des ombres franches qui soulignent les facettes des objets. Une image d'environnement (HDRI) complète l'éclairage. Le diorama se détache sur un fond bleu azur uni, un ciel calme qui contraste avec la fureur de la course.",
                media: { type: 'image', src: 'image/diorama_materiau.png', alt: "Réglage de l'éclairage d'environnement dans les nodes de Blender" },
            },
        ],
        takeaway: "Ce projet m'a permis d'apprendre à maîtriser Blender et de développer ma créativité en 3D, à partir d'un thème entièrement libre.",
        links: [
            { label: "Voir l'animation", url: 'image/video/animation_blender3D.mp4', icon: 'fa-solid fa-play' },
            { label: "Lire la note d'intention", url: 'image/pdf/note_intention_3D.pdf', icon: 'fa-solid fa-file-pdf' },
        ],
    },
    {
        slug: 'affiche-alwest-fest',
        title: "Affiche A l'West Fest",
        kicker: 'Graphisme',
        cover: 'image/Affiche_SAE103.webp',
        meta: [
            { label: 'Outils', value: 'Affinity Designer' },
            { label: 'Contexte', value: "Festival MMI de l'IUT de Lannion" },
        ],
        hero: { type: 'image', src: 'image/Affiche_SAE103.webp', alt: "Affiche A l'West Fest", tall: true },
        intro: "Une affiche promotionnelle pour le festival MMI « A l'West Fest ».",
        steps: [
            {
                title: 'La typographie',
                text: "Un titre fort, pensé pour être lu de loin et porter l'identité du festival.",
            },
            {
                title: 'La mise en page',
                text: 'Organisation des informations et composition vectorielle sous Affinity Designer.',
            },
        ],
        links: [{ label: "Voir l'affiche", url: 'image/Affiche_SAE103.webp', icon: 'fa-solid fa-image' }],
    },
    {
        slug: 'article-sport-2050',
        title: 'Article Sport 2050',
        kicker: 'Écriture',
        cover: "image/Capture d'écran 2026-03-19 1835498-modified.webp",
        meta: [{ label: 'Rôle', value: 'Recherche, rédaction et mise en page' }],
        hero: { type: 'image', src: "image/Capture d'écran 2026-03-19 1835498-modified.webp", alt: 'Article Sport 2050' },
        intro: "Un article de prospective qui imagine l'avenir d'ici 2050.",
        steps: [
            {
                title: 'Chercher',
                text: "Recherches pour appuyer l'article sur des tendances réelles.",
            },
            {
                title: 'Écrire',
                text: "Rédaction de l'article avec une écriture journalistique.",
            },
            {
                title: 'Mettre en page',
                text: "Mise en page documentaire de l'article.",
            },
        ],
        links: [{ label: "Lire l'article", url: 'image/pdf/article_sport_2050.pdf', icon: 'fa-solid fa-file-pdf' }],
    },
    {
        slug: 'la-derniere-presence',
        title: 'La Dernière Présence',
        kicker: 'Audiovisuel',
        cover: 'image/la_derniere_presence-modified.webp',
        meta: [
            { label: 'Format', value: 'Court métrage étudiant, sans dialogue' },
            { label: 'Rôle', value: 'Scénario, tournage, montage et colorimétrie' },
            { label: 'Outils', value: 'Sony A7 III, DaVinci Resolve' },
        ],
        hero: { type: 'youtube', src: 'kK0-WsOrHQs', alt: 'Court métrage La Dernière Présence' },
        intro: 'Un court métrage réalisé de A à Z, qui raconte son histoire uniquement par l’image : une narration visuelle et atmosphérique, sans aucun dialogue.',
        steps: [
            {
                title: 'Écrire le scénario',
                text: 'Sans dialogue, tout le récit doit passer par les plans, les gestes et l’ambiance : le scénario est pensé pour être compris uniquement à l’image.',
            },
            {
                title: 'Tourner',
                text: 'Tournage au Sony A7 III.',
                media: { type: 'image', src: 'image/la_derniere_presence-modified.webp', alt: 'Image du court métrage' },
            },
            {
                title: 'Monter',
                text: 'Montage sous DaVinci Resolve pour construire le rythme du film.',
            },
            {
                title: 'Étalonner',
                text: 'Colorimétrie sous DaVinci Resolve pour installer l’atmosphère du film.',
            },
        ],
        links: [{ label: 'Regarder le film', url: 'https://youtu.be/kK0-WsOrHQs', icon: 'fa-brands fa-youtube' }],
    },
    {
        slug: 'audit-arches-papers',
        title: 'Audit Arches Papers',
        kicker: 'Communication',
        cover: 'image/Arches-modified.webp',
        meta: [
            { label: 'Entreprise', value: 'Arches Papers (groupe F.I.L.A), papiers d’art' },
            { label: 'Rôle', value: 'Audit stratégique et communication' },
        ],
        hero: { type: 'image', src: 'image/Arches-modified.webp', alt: 'Logo Arches Papers', tall: true },
        intro: 'Arches fabrique du papier d’art depuis 1492. Mon travail : analyser l’entreprise, son marché et sa communication, puis proposer des pistes d’amélioration.',
        steps: [
            {
                title: 'Connaître l’organisation',
                text: 'Fiche d’identité de l’entreprise (statut, effectifs, chiffre d’affaires, clientèle, labels comme « Entreprise du Patrimoine Vivant »), puis son histoire : du moulin à papier de 1492 au rachat par le groupe italien F.I.L.A en 2020.',
            },
            {
                title: 'SWOT et PESTEL',
                text: 'Forces, faiblesses, opportunités et menaces, puis les influences extérieures : coût des matières premières, passage au numérique, nouvelles lois sur le recyclage du papier.',
            },
            {
                title: 'Face à la concurrence',
                text: 'Comparaison avec Fabriano, St Cuthberts Mill et Hahnemühle : taille, ancienneté, chiffre d’affaires, marchés et canaux de communication.',
            },
            {
                title: 'Chiffres et trafic',
                text: 'Audit économique (chiffre d’affaires 2023 en baisse de 14 %, résultat net négatif) et audit du trafic du site : environ 40 000 visites par mois, dont plus de 60 % sur mobile.',
            },
            {
                title: 'Ergonomie et sémiotique du site',
                text: 'Analyse du site selon les 8 critères d’ergonomie (guidage, charge, cohérence, compréhension…), puis de ses signes : ton, typographies, couleurs, animations et architecture de l’information.',
            },
        ],
        links: [
            { label: 'Ouvrir le dossier', url: 'image/pdf/Doc_ArchesPapers.pdf', icon: 'fa-solid fa-file-pdf' },
            { label: 'Voir le diaporama', url: 'image/pdf/Diapo_ArchesPapers.pdf', icon: 'fa-solid fa-file-powerpoint' },
        ],
    },
    {
        slug: 'be-green',
        title: 'Be Green',
        kicker: 'Gestion de projet',
        cover: 'image/affiche_ODD15-modified.webp',
        meta: [
            { label: 'Contexte', value: 'SAÉ 1.06, Objectif de Développement Durable 15' },
            { label: 'Méthode', value: 'Gestion de projet agile (Scrum)' },
        ],
        hero: { type: 'image', src: 'image/affiche_ODD15.webp', alt: 'Affiche Be Green', tall: true },
        intro: 'Créer des espaces verts au sein de l’IUT pour y planter des fleurs et des arbres menacés qui peuvent vivre dans le Trégor.',
        steps: [
            {
                title: 'Faire l’état des lieux',
                text: 'Le campus compte peu d’espèces végétales. Les pelouses et les espaces inutilisés peuvent accueillir des plantations, et offrir une place aux abeilles et aux insectes.',
            },
            {
                title: 'Trouver l’idée',
                text: 'Relancer la biodiversité, redonner des couleurs à l’IUT et aider les étudiants stressés à aller mieux, grâce aux plantes et à l’activité de s’en occuper.',
            },
            {
                title: 'Cadrer le projet',
                text: 'Rédaction du cahier des charges et organisation du travail en mode agile (Scrum).',
            },
            {
                title: 'Communiquer',
                text: 'Création de supports de communication, dont l’affiche, pour faire connaître le projet et inviter d’autres personnes à le rejoindre.',
                media: { type: 'image', src: 'image/affiche_ODD15.webp', alt: 'Affiche Be Green' },
            },
        ],
        links: [
            { label: "Voir l'affiche", url: 'image/affiche_ODD15.webp', icon: 'fa-solid fa-image' },
            { label: 'Cahier des charges', url: 'image/pdf/Cahier_des_charges.pdf', icon: 'fa-solid fa-file-invoice' },
            { label: 'Résumé du projet', url: 'image/pdf/Resume_projet.pdf', icon: 'fa-solid fa-file-lines' },
            { label: 'Fiche état des lieux', url: 'image/pdf/Fiche_etat-des-lieux.pdf', icon: 'fa-solid fa-clipboard-list' },
            { label: 'Fiche idée', url: 'image/pdf/Fiche_idee.pdf', icon: 'fa-solid fa-lightbulb' },
        ],
    },
    {
        slug: 'poster-datalogie',
        title: 'Poster Datalogie',
        kicker: 'Graphisme',
        cover: "image/Capture d'écran 2026-03-19 185727-modified.webp",
        meta: [
            { label: 'Sujet', value: 'Consommation d’eau par habitant' },
            { label: 'Technique', value: 'Photomontage et data design' },
        ],
        hero: { type: 'image', src: 'image/Poster_Satellite.webp', alt: 'Poster sur la consommation d’eau' },
        intro: 'Rendre concrète une donnée abstraite : la consommation annuelle d’eau par habitant. Un Américain consomme en moyenne 20 fois plus d’eau qu’un Kényan.',
        steps: [
            {
                title: 'Comparer quatre pays',
                text: 'États-Unis, Australie, France et Kenya : quatre pays aux profils très différents, pour faire ressortir les inégalités face à l’eau.',
            },
            {
                title: 'La métaphore du lac',
                text: 'Le lac devient l’unité de mesure. Par photomontage, chaque étendue d’eau est agrandie selon la consommation réelle du pays : plus elle est forte, plus le lac « dévore » le paysage.',
            },
            {
                title: 'Détourner Google Earth',
                text: 'L’interface de Google Earth est reprise à l’identique (barre de recherche qui sert de titre, épingles, typographie) pour faire croire à une vraie capture d’écran. Le pied de page donne les sources et des coordonnées qui pointent vers l’IUT de Lannion.',
                media: { type: 'image', src: 'image/Poster_Satellite.webp', alt: 'Poster en vue satellite' },
            },
            {
                title: 'Provoquer une prise de conscience',
                text: 'La vue aérienne réaliste place le spectateur en témoin : en voyant ces lacs côte à côte, il mesure d’un coup d’œil l’inégalité d’accès à l’eau dans le monde.',
            },
        ],
        links: [
            { label: 'Voir le poster', url: 'image/Poster_Satellite.webp', icon: 'fa-solid fa-image' },
            { label: "Lire la note d'intention", url: 'image/pdf/Note_intention_Poster.pdf', icon: 'fa-solid fa-file-pdf' },
        ],
    },
    {
        slug: 'peche-a-pied',
        title: 'Application de pêche à pied',
        kicker: 'UX/UI',
        cover: "image/Capture d'écran 2026-03-19 185630-modified.webp",
        meta: [
            { label: 'Date', value: 'Septembre 2025' },
            { label: 'Équipe', value: 'En binôme' },
            { label: 'Méthodes', value: 'Personas, parcours utilisateur, prototypage' },
        ],
        hero: { type: 'image', src: "image/Capture d'écran 2026-03-19 185630-modified.webp", alt: 'Application de pêche à pied' },
        intro: 'Concevoir une application qui accompagne les pêcheurs à pied, avant, pendant et après leur sortie.',
        steps: [
            {
                title: 'Comprendre les utilisateurs',
                text: 'Création de personas pour représenter les différents profils de pêcheurs à pied.',
            },
            {
                title: 'Cartographier le parcours',
                text: 'Un parcours utilisateur (UJM) en trois temps : avant (s’informer sur les espèces, les lieux, la marée et la réglementation), pendant (trouver, trier, surveiller la marée) et après (nettoyer, cuisiner, partager). Pour chaque moment : ce que la personne pense, fait, craint et ressent.',
            },
            {
                title: 'Prototyper',
                text: 'Prototype haute fidélité de l’application, construit à partir des besoins et des peurs repérés dans le parcours.',
                media: { type: 'image', src: "image/Capture d'écran 2026-03-19 185630-modified.webp", alt: 'Écrans de l’application' },
            },
        ],
        links: [
            { label: 'Voir le dossier', url: 'image/pdf/Application pêche à pied.pdf', icon: 'fa-solid fa-file-pdf' },
            { label: 'Personas', url: 'image/pdf/Persona_UX.pdf', icon: 'fa-solid fa-user' },
            { label: 'Parcours utilisateur', url: 'image/pdf/UJM_UX.pdf', icon: 'fa-solid fa-route' },
        ],
    },
    {
        slug: 'affiche-de-film',
        title: 'Affiche de Film',
        kicker: 'Graphisme',
        cover: 'image/affiche-modified.webp',
        meta: [{ label: 'Outils', value: 'Affinity Photo' }],
        hero: { type: 'image', src: 'image/affiche.webp', alt: 'Affiche de film', tall: true },
        intro: 'Une affiche de cinéma réaliste, qui respecte les codes de l’industrie.',
        steps: [
            {
                title: 'Les codes du cinéma',
                text: 'Hiérarchie visuelle et billing block (le bloc de crédits en bas de l’affiche), comme sur une vraie affiche de film.',
            },
            {
                title: 'Composer',
                text: 'Un travail de composition complexe sous Affinity Photo.',
            },
            {
                title: 'Étalonner',
                text: 'Étalonnage de l’image pour unifier l’ambiance de l’affiche.',
            },
        ],
        links: [{ label: "Voir l'affiche", url: 'image/affiche.webp', icon: 'fa-solid fa-image' }],
    },
    {
        slug: 'logo-streetwear',
        title: 'Logo Streetwear',
        kicker: 'Graphisme',
        cover: 'image/Hover_Streetwear_NSB-modified.webp',
        meta: [
            { label: 'Marque', value: 'Höver' },
            { label: 'Outils', value: 'Illustrator' },
        ],
        hero: { type: 'image', src: 'image/Hover_Streetwear_NSB.webp', alt: 'Identité visuelle Höver', tall: true },
        intro: 'Une identité visuelle complète pour Höver, une marque de streetwear.',
        steps: [
            {
                title: 'Chercher le logotype',
                text: 'Recherches de logotype sous Illustrator pour trouver la signature de la marque.',
            },
            {
                title: 'Décliner l’identité',
                text: 'Déclinaisons graphiques du logo pour construire une identité visuelle complète.',
            },
        ],
        links: [{ label: "Voir l'identité", url: 'image/Hover_Streetwear_NSB.webp', icon: 'fa-solid fa-image' }],
    },
    {
        slug: 'pokedex',
        title: 'Site Web Pokémon',
        kicker: 'Développement web',
        cover: 'image/site_pokemon_accueil-modified.webp',
        meta: [{ label: 'Technologies', value: 'HTML, CSS, JavaScript, PokeAPI' }],
        hero: { type: 'image', src: 'image/site_pokemon_accueil-modified.webp', alt: 'Accueil du Pokédex' },
        intro: 'Un Pokédex interactif complet, alimenté par l’API publique PokeAPI.',
        steps: [
            {
                title: 'Récupérer les données',
                text: 'Appels à la PokeAPI pour charger les statistiques, les types et les images de chaque Pokémon.',
            },
            {
                title: 'Une interface dynamique',
                text: 'Affichage généré en JavaScript à partir des données reçues.',
            },
            {
                title: 'Gérer sa collection',
                text: 'Ajout d’une gestion de collection pour garder ses Pokémon.',
            },
        ],
        links: [{ label: 'Voir le site', url: 'projects/pokemon/index.html', icon: 'fa-solid fa-arrow-up-right-from-square' }],
    },
    {
        slug: 'mini-projet-bulma',
        title: 'Mini-Projet Bulma',
        kicker: 'Développement web',
        cover: 'image/mini_projet_bulma-modified.webp',
        meta: [{ label: 'Technologies', value: 'HTML, framework CSS Bulma' }],
        hero: { type: 'image', src: 'image/mini_projet_bulma-modified.webp', alt: 'Interface inspirée de Spotify' },
        intro: 'L’intégration d’une interface inspirée de Spotify avec le framework CSS Bulma.',
        steps: [
            {
                title: 'Découvrir Bulma',
                text: 'Prise en main des composants du framework : cards, hero, navbar.',
            },
            {
                title: 'Intégrer et adapter',
                text: 'Assemblage de l’interface et adaptation responsive à toutes les tailles d’écran.',
            },
        ],
        links: [{ label: 'Voir le site', url: 'projects/bulma/index.html', icon: 'fa-solid fa-arrow-up-right-from-square' }],
    },
    {
        slug: 'mini-projet-js',
        title: 'Mini-Projet JS',
        kicker: 'Développement web',
        cover: "image/Capture d'écran 2026-03-19 183226-modified.webp",
        meta: [{ label: 'Technologies', value: 'JavaScript, Leaflet' }],
        hero: { type: 'image', src: "image/Capture d'écran 2026-03-19 183226-modified.webp", alt: 'Carte des arbres remarquables' },
        intro: 'Une carte interactive des arbres remarquables des Côtes-d’Armor.',
        steps: [
            {
                title: 'Afficher la carte',
                text: 'Mise en place de la carte avec la bibliothèque Leaflet.',
            },
            {
                title: 'Placer les arbres',
                text: 'Gestion dynamique des données pour lister et situer chaque arbre remarquable.',
            },
            {
                title: 'Manipuler la page',
                text: 'Mise à jour de la page en JavaScript (DOM) selon les interactions de l’utilisateur.',
            },
        ],
        links: [{ label: 'Voir le site', url: 'projects/js/index.html', icon: 'fa-solid fa-arrow-up-right-from-square' }],
    },
];

export const getProjectPage = (slug) => PROJECT_PAGES.find((p) => p.slug === slug);
