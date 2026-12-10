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
            { label: 'Contexte', value: "SAÉ 1.02, festival MMI de l'IUT de Lannion" },
            { label: 'Équipe', value: 'En trio' },
            { label: 'Rôle', value: 'Plan de communication, phase de conversion et teaser' },
        ],
        hero: { type: 'image', src: 'image/AWF_Background-modified.webp', alt: "Visuel A l'West Fest 2ème édition" },
        intro: "Comment rendre le festival MMI incontournable pour les étudiants ? Notre réponse : une recommandation de communication complète, du premier teaser au communiqué de presse.",
        steps: [
            {
                title: 'Fixer les objectifs',
                text: "Quatre objectifs, dans l'ordre : se faire connaître, informer (date, lieu, catégories), transmettre les valeurs de convivialité du festival, puis pousser les étudiants à déposer leurs projets. Pour chacun, un canal adapté : Instagram pour tout le monde, Discord pour les étudiants, LinkedIn pour les entreprises et les sponsors, des mails et le journal local.",
                media: { type: 'image', src: 'image/annexes/awf_objectifs.webp', alt: "Plan de communication : objectifs et moyens", tall: true },
            },
            {
                title: 'Planifier les actions',
                text: "Un calendrier en six phases, de janvier à la rentrée suivante : teasers mi-janvier, réunion d'information et mails en février, puis de la semaine 8 à la semaine 19 un quiz, le hashtag #AlWestFest2025 et un mème par semaine sur chaque catégorie du festival. Fin mai, l'ouverture des inscriptions ; le 19 juin, le jour J ; après, les retours des participants et le film de la cérémonie.",
                media: { type: 'image', src: 'image/annexes/awf_planning.webp', alt: "Planning des actions de communication", tall: true },
            },
            {
                title: 'Écrire la charte éditoriale',
                text: "Un ton encourageant, bienveillant et drôle, avec le tutoiement et quelques anglicismes. Des couleurs chaudes, une mascotte (le chat Branly) et des règles pour chaque réseau : rythme de publication, 10 à 15 hashtags en anglais, des emojis avec modération.",
                media: { type: 'image', src: 'image/annexes/awf_charte.webp', alt: "Charte éditoriale A l'West Fest", tall: true },
            },
            {
                title: 'Prototyper la conversion',
                text: "Je me suis chargé de la phase de conversion : le mail et le post Instagram qui annoncent l'ouverture des inscriptions, avec la date limite, les lots à gagner, le lien et un QR code pour s'inscrire en un geste.",
                media: { type: 'image', src: 'image/annexes/awf_conversion.webp', alt: "Mail et post de la phase de conversion", tall: true },
            },
            {
                title: 'Un teaser vidéo',
                text: "Réalisé ensemble pour la phase de prélancement : une bande-annonce façon film, qui donne envie sans trop en dire. Le dossier se termine par un communiqué de presse et l'organisation du jour J : signalétique à l'entrée, plan du site et étudiants en tenue pour accueillir le public.",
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
        meta: [
            { label: 'Sujet', value: "Le sport à l'IUT de Lannion en 2050" },
            { label: 'Rôle', value: 'Recherche, rédaction et mise en page' },
        ],
        hero: { type: 'image', src: "image/Capture d'écran 2026-03-19 1835498-modified.webp", alt: 'Article Sport 2050' },
        intro: "Imaginer le sport de 2050 à l'IUT : un triathlon hybride qui mêle course à pied, vélo en réalité virtuelle et prompting.",
        steps: [
            {
                title: 'Inventer un sport',
                text: "Le triathlon hybride ajoute une dimension mentale et technologique à l'effort physique, à l'image de l'IUT : polyvalence, innovation et un soupçon de folie. Dans l'article, 450 étudiants s'affrontent devant plus de 2 000 spectateurs.",
            },
            {
                title: 'Rester crédible',
                text: "Chaque épreuve part d'une technologie qui existe déjà, poussée plus loin : des textiles connectés qui affichent le rythme cardiaque sur écran géant, un parcours de 12 km dans une Lannion reconstituée en réalité virtuelle, et une épreuve où il faut résoudre un défi avec ChatGPT, Sora et Copilot en un minimum de prompts.",
                media: { type: 'image', src: 'image/annexes/sport2050_epreuves.webp', alt: "Page de l'article sur l'e-cycling et le prompting", tall: true },
            },
            {
                title: 'Écrire comme un journaliste',
                text: "Un chapô qui résume l'événement, un intertitre par épreuve, un encadré « Lire aussi » et des athlètes inventés aux noms en jeux de mots. Le ton reste sérieux en surface, mais décalé.",
            },
            {
                title: 'Mettre en page',
                text: "Un visuel d'en-tête futuriste et une mise en page aérée, comme un article web. La conclusion invite à suivre la course en direct, avec un clin d'œil aux animateurs d'A l'West Fest.",
                media: { type: 'image', src: 'image/annexes/sport2050_page.webp', alt: "Première page de l'article Sport 2050", tall: true },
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
                text: 'Fiche d’identité de l’entreprise, à partir de Societe.com, Pappers et Kompass (statut, effectifs, chiffre d’affaires, clientèle, labels comme « Entreprise du Patrimoine Vivant »), puis son histoire : du moulin à papier de 1492 au rachat par le groupe italien F.I.L.A en 2020.',
                media: { type: 'image', src: 'image/annexes/arches_organisation.webp', alt: "Tableau de l’organisation Arches Papers", tall: true },
            },
            {
                title: 'SWOT et PESTEL',
                text: 'Forces, faiblesses, opportunités et menaces, puis les influences extérieures : coût des matières premières, passage au numérique, nouvelles lois sur le recyclage du papier. Sans oublier la controverse : le prix du papier a augmenté de 79 % entre 2022 et 2024.',
                media: { type: 'image', src: 'image/annexes/arches_pestel.webp', alt: "Analyse PESTEL d’Arches Papers", tall: true },
            },
            {
                title: 'Face à la concurrence',
                text: 'Comparaison avec Fabriano, St Cuthberts Mill et Hahnemühle : taille, ancienneté, chiffre d’affaires, marchés et canaux de communication.',
                media: { type: 'image', src: 'image/annexes/arches_concurrence.webp', alt: "Tableau de la concurrence", tall: true },
            },
            {
                title: 'Chiffres et trafic',
                text: 'Audit économique (chiffre d’affaires 2023 en baisse de 14 %, résultat net négatif) et audit du trafic du site : environ 40 000 visites par mois, dont plus de 60 % sur mobile.',
                media: { type: 'image', src: 'image/annexes/arches_economique.webp', alt: "Audit économique d’Arches Papers", tall: true },
            },
            {
                title: 'Ergonomie et sémiotique du site',
                text: 'Analyse du site selon les 8 critères d’ergonomie (guidage, charge, cohérence, compréhension…), puis de ses signes : ton, typographies, couleurs, animations et architecture de l’information. Points faibles relevés : des titres visibles seulement au survol, une barre de recherche qui cache la moitié de l’écran et des éléments qui se chevauchent sur mobile.',
                media: { type: 'image', src: 'image/annexes/arches_ergonomie.webp', alt: "Audit ergonomique en 8 critères", tall: true },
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
            { label: 'Rôle', value: 'Chef de projet' },
            { label: 'Équipe', value: '4 étudiants, sur 10 semaines' },
        ],
        hero: { type: 'image', src: 'image/affiche_ODD15.webp', alt: 'Affiche Be Green', tall: true },
        intro: 'Comment embellir l’IUT tout en sauvegardant la biodiversité ? Be Green propose de créer des espaces verts sur le campus pour y planter des fleurs et des arbres menacés du Trégor.',
        steps: [
            {
                title: 'Faire l’état des lieux',
                text: 'Environ 1 100 étudiants et tout le personnel sont concernés. Les chiffres posent l’enjeu : 9,1 % des sols français sont artificialisés et la France est le 6e pays qui abrite le plus d’espèces menacées. Nous avons étudié ce que font déjà d’autres campus et villes : l’université de Nîmes, les « îlots de biodiversité » du campus de Poitiers (une idée que nous avons reprise) et la charte de l’arbre de Landerneau.',
                media: { type: 'image', src: 'image/annexes/begreen_etat-des-lieux.webp', alt: "Fiche état des lieux du projet Be Green" },
            },
            {
                title: 'Trouver l’idée',
                text: 'Une fiche idée en trois questions. Quoi ? Des espaces verts collaboratifs, plantés d’espèces menacées et locales, avec l’aide de professionnels. Pourquoi ? Relancer la biodiversité, accueillir abeilles et insectes, et aider les étudiants stressés grâce aux plantes et au jardinage. Pour qui ? L’IUT de Lannion d’abord, puis tous les établissements trop peu végétalisés.',
                media: { type: 'image', src: 'image/annexes/begreen_fiche-idee.webp', alt: "Fiche idée : quoi, pourquoi, pour qui", tall: true },
            },
            {
                title: 'Rédiger le cahier des charges',
                text: 'Objectifs, livrables (présentation en anglais, affiche, carte mentale de l’ODD 15, liste des plantes menacées du Trégor, calendrier) et moyens : outils de jardinage, graines, réseaux sociaux, étudiants volontaires et professionnels des espaces verts.',
                media: { type: 'image', src: 'image/annexes/begreen_cahier-des-charges.webp', alt: "Cahier des charges : livrables et moyens alloués", tall: true },
            },
            {
                title: 'Piloter l’équipe',
                text: 'En tant que chef de projet, j’ai réparti les tâches et les rôles, fixé les jalons et géré les imprévus. Le projet suit cinq phases sur 10 semaines (démarrage, planification, exécution, suivi, clôture), avec au moins une réunion par semaine et des comptes rendus réguliers.',
                media: { type: 'image', src: 'image/annexes/begreen_calendrier.webp', alt: "Calendrier du projet en cinq phases", tall: true },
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
            { label: 'Cours', value: 'Design d’expérience (R3.03), en binôme' },
            { label: 'Méthodes', value: 'Benchmark, persona, parcours utilisateur, SCAMPER, wireframes, test SUS' },
        ],
        hero: { type: 'image', src: "image/Capture d'écran 2026-03-19 185630-modified.webp", alt: 'Application de pêche à pied' },
        intro: 'Coquill’App : une application qui guide les pêcheurs occasionnels et les touristes avant et pendant leur sortie de pêche à pied.',
        steps: [
            {
                title: 'Étudier l’existant',
                text: 'Analyse de quatre applications de pêche (FishFriender, FishAngler, Fishbrain, Fishsurfing) : carnets de prises, cartes de spots, réseaux sociaux. Puis une recherche documentaire classée par thème (sécurité, équipement, technique, espèces, marées), chaque source notée selon son utilité.',
                media: { type: 'image', src: 'image/annexes/peche_benchmark.webp', alt: "Benchmark des applications de pêche" },
            },
            {
                title: 'Comprendre l’utilisateur',
                text: 'Un persona, Gilbert : 67 ans, retraité, il a découvert la pêche à pied en vacances en Bretagne. Il veut reconnaître les espèces et savoir où pêcher, mais il est peu à l’aise avec le numérique et se méfie des informations non vérifiées.',
                media: { type: 'image', src: 'image/annexes/peche_persona.webp', alt: "Persona de Gilbert Desbordes" },
            },
            {
                title: 'Cartographier le parcours',
                text: 'Un parcours utilisateur en trois temps : avant (espèces, lieux, marée, réglementation), pendant (trier ses prises, surveiller la marée) et après (nettoyer ses coquillages). Pour chaque moment : ce que la personne pense, fait, craint et ressent. Les grandes peurs ressortent : ne pas être dans les règles, être surpris par la marée, tomber malade.',
                media: { type: 'image', src: 'image/annexes/peche_parcours.webp', alt: "User Journey Map de la pêche à pied" },
            },
            {
                title: 'Définir les fonctionnalités',
                text: 'Huit écrans hiérarchisés : accueil, carte des spots avec filtres, fiche spot, espèces, marées avec alertes, carnet de pêche et statistiques, profil. La méthode SCAMPER transforme chaque peur en fonction : météo et marée réunies au même endroit, carte des zones autorisées, conseils de conservation pour éviter les risques sanitaires.',
                media: { type: 'image', src: 'image/annexes/peche_scamper.webp', alt: "Fonctionnalités issues de la méthode SCAMPER" },
            },
            {
                title: 'Prototyper',
                text: 'Wireframes de tous les écrans sur Figma, avec un menu en bas commun à toute l’application.',
                media: { type: 'image', src: 'image/annexes/peche_wireframes.webp', alt: 'Wireframes des écrans de l’application' },
            },
            {
                title: 'Tester',
                text: 'Test d’utilisabilité (System Usability Scale) auprès de 6 participants : 74/100 en moyenne, au-dessus de la moyenne de 68, dès le stade des wireframes. Les pistes d’amélioration : ajouter des libellés aux icônes, simplifier le passage entre calendrier et sécurité, mettre en avant la météo et les spots.',
                media: { type: 'image', src: 'image/annexes/peche_test-sus.webp', alt: "Résultats du test System Usability Scale" },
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
