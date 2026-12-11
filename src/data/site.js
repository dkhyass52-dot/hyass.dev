/*
 * Tout le texte du site est ici.
 * Astuce : « \u00a0 » est une espace insécable (avant « : ? ! » en français, pour éviter un retour à la ligne).
 */

export const site = {
  name: 'Hyacinthe Dossakpedji',
  firstName: 'Hyacinthe',
  initials: 'HD',
  role: 'Développeur web full stack',
  city: 'Abomey-Calavi',
  location: 'Abomey-Calavi, Bénin',
  timeZone: 'Africa/Porto-Novo', // pour l'heure affichée dans le pied de page
  email: 'dkhyass52@gmail.com',
  phone: '+229 01 59 95 17 08',
  responseTime: 'Je lis chaque message et je réponds sous 24\u00a0h.',

  // Formulaire de contact (Web3Forms, gratuit) : clé d'accès reçue par e-mail sur https://web3forms.com
  // Cette clé peut être publique : elle sert seulement à envoyer les messages vers ta boîte mail.
  // Vide = le bouton « Envoyer » ouvre l'application e-mail du visiteur.
  web3formsKey: '90e2032e-7a9f-472c-8dc1-a43ac6d6469e',

  // Un lien vide ('') est masqué sur le site en ligne.
  // Pendant le développement (npm run dev), il reste visible et affiche un rappel.
  links: {
    whatsapp: 'https://wa.me/2290159951708',
    github: 'https://github.com/dkhyass52-dot',
    linkedin: '',
    cv: '/cv-hyacinthe-dossakpedji.pdf', // ex. '/cv-hyacinthe-dossakpedji.pdf' (fichier placé dans public/)
  },
}

// Titres des sections. Pour « Méthode » et « Contact », la 2e partie est mise en valeur (couleur ou surligneur).
export const headings = {
  services: 'Ce que je peux faire pour vous',
  projects: 'Réalisations récentes',
  projectsNote: 'Cliquez sur un projet pour le découvrir',
  process: ['Comment on travaille', 'ensemble'],
  skills: 'Mes outils de travail',
  contact: ['Un projet en tête\u00a0?', 'Parlons-en.'],
}

export const nav = [
  { href: '#apropos', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#projets', label: 'Projets' },
  { href: '#methode', label: 'Méthode' },
  { href: '#contact', label: 'Contact' },
]

export const hero = {
  greeting: ['Bonjour, je suis', 'Hyacinthe.'],
  lead: 'Je crée des',
  // Les mots qui défilent dans le titre, chacun avec sa couleur.
  words: [
    { text: 'sites vitrines', color: '#FFC83D' },
    { text: 'applications web', color: '#8FA8FF' },
    { text: 'e-commerces', color: '#FF7A4D' },
    { text: 'tableaux de bord', color: '#7FE0A8' },
    { text: 'vidéos animées', color: '#C3B2FF' },
  ],
  circled: 'de A à Z.',
  intro:
    "Je conçois l'interface, je développe le back-end et je mets votre projet en ligne. Et pour le faire connaître, je réalise aussi vos vidéos en motion design.",
}

// Bandeaux croisés sous l'accueil : les logos des technologies défilent.
// Le bleu (devant) et le jaune (derrière). Chaque nom doit avoir son logo dans src/components/TechLogo.jsx.
export const bands = {
  front: ['React', 'Laravel', 'WordPress', 'Tailwind CSS', 'JavaScript', 'PHP', 'MySQL', 'WooCommerce'],
  back: ['Git', 'GitHub', 'Vercel', 'Vite', 'GSAP', 'Inertia', 'Figma', 'Elementor', 'HTML5', 'CSS3', 'Bootstrap'],
}

export const about = {
  // La grande phrase en haut de la section (les mots s'allument au fil de la lecture).
  statement:
    "Développeur full stack et motion designer, je construis des sites et des applications qui servent vraiment l'activité de mes clients.",
  photoAlt: 'Hyacinthe Dossakpedji, chemise blanche, appuyé sur un comptoir',
  status: 'Disponible en freelance · sur place ou à distance',
  // Les paragraphes de présentation.
  bio: [
    "Formé au développement web à EIG Bénin, j'ai fait mes armes chez SACOM Digital Agency, où j'ai conçu des sites pour de vrais clients\u00a0: une institution de microfinance, une marque de textile haut de gamme, une association professionnelle.",
    "Aujourd'hui indépendant, j'accompagne commerces, PME et associations de la maquette à la mise en ligne\u00a0: interface, back-end, paiement, hébergement, et la vidéo qui fait connaître le projet.",
  ],
  // Les chiffres qui comptent depuis zéro quand ils apparaissent.
  stats: [
    { value: 7, label: 'projets réalisés' },
    { value: 1, label: 'seul interlocuteur, du début à la fin' },
    { value: 24, suffix: '\u00a0h', label: 'pour vous répondre' },
  ],
  // Le parcours, du plus récent au plus ancien.
  path: [
    { when: "Aujourd'hui", what: 'Développeur web & motion designer', where: 'Indépendant · Bénin et à distance' },
    { when: 'Août – nov. 2026', what: 'Développeur web (stage)', where: 'SACOM Digital Agency · Abomey-Calavi' },
    { when: 'Depuis oct. 2025', what: 'Formation en développement web', where: 'EIG Bénin' },
  ],
  // Ma façon de travailler.
  values: [
    { title: 'Des interfaces soignées', text: 'Des écrans clairs et rapides, sur téléphone comme sur ordinateur.' },
    { title: 'Une base technique solide', text: 'Des données bien organisées, un site sécurisé et prêt à grandir.' },
    { title: 'Un code facile à reprendre', text: 'Un projet propre, documenté et simple à faire évoluer.' },
  ],
}

// Les offres de la section « Services », dans l'ordre.
// - kicker   : la promesse en une ligne
// - includes : ce qui est compris dans l'offre
// - tags     : les technologies (avec leur logo, voir src/components/TechLogo.jsx)
export const services = [
  {
    title: 'Sites vitrines',
    kicker: 'Être trouvé et inspirer confiance',
    text: 'Un site clair et rapide qui présente votre activité, rassure vos visiteurs et les transforme en clients.',
    includes: ['Design sur mesure, pensé pour le mobile', 'Référencement Google (SEO)', 'Bouton WhatsApp et formulaire de contact', 'Mise en ligne et nom de domaine'],
    tags: ['WordPress', 'React', 'Tailwind CSS'],
  },
  {
    title: 'E-commerce',
    kicker: 'Vendre en ligne, 24\u00a0h sur 24',
    text: "Une boutique complète pour présenter vos produits et encaisser vos commandes, au Bénin comme à l'international.",
    includes: ['Catalogue et fiches produits', 'Paiement Mobile Money et carte bancaire', 'Commandes WhatsApp et suivi des ventes', 'Prise en main de la boutique'],
    tags: ['WooCommerce', 'WordPress', 'PHP'],
  },
  {
    title: 'Applications web',
    kicker: 'Gérer votre activité en ligne',
    text: 'Plateformes et outils sur mesure\u00a0: comptes clients, réservations, livraisons, tableaux de bord. Une base solide, sécurisée et prête à grandir.',
    includes: ['Analyse du besoin et cahier des charges', 'Espaces utilisateurs et administration', 'Paiement en ligne et e-mails automatiques', 'Hébergement et suivi après le lancement'],
    tags: ['Laravel', 'React', 'MySQL'],
  },
  {
    title: 'Vidéos motion design',
    kicker: 'Faire connaître votre offre',
    text: 'Des vidéos animées au format vertical pour TikTok, Reels et statut WhatsApp\u00a0: présenter un produit, lancer un site, annoncer une promotion.',
    includes: ['Format 9:16, de 15 à 45 secondes', 'Textes animés, musique et logo', 'Retouches incluses', 'Livraison prête à publier'],
    tags: ['TikTok & Reels', 'Statut WhatsApp'],
  },
]

export const steps = [
  { title: 'On échange', text: 'Vous me présentez votre projet. Je pose des questions pour bien comprendre votre besoin et vos utilisateurs.' },
  { title: 'Je propose', text: "Je vous montre la structure du site et une maquette avant d'écrire la moindre ligne de code." },
  { title: 'Je développe', text: "Interface, back-end et base de données. Vous suivez l'avancement et donnez votre avis à chaque étape." },
  { title: 'Je mets en ligne', text: 'Déploiement, optimisation et référencement. Votre site est prêt à recevoir ses premiers visiteurs.' },
]

export const skills = [
  { title: 'Front-end', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS'] },
  { title: 'Back-end', items: ['PHP', 'Laravel', 'MySQL'] },
  { title: 'Bases de données', items: ['MySQL', 'SQL', 'Conception de BDD'] },
  { title: 'Outils', items: ['Git & GitHub', 'VS Code', 'Figma', 'ChatGPT, Claude'] },
]

// Choix proposés dans le formulaire de contact.
export const projectTypes = [
  { value: 'Site vitrine', label: 'Site vitrine' },
  { value: 'Application web', label: 'Application web' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Vidéo motion design', label: 'Vidéo motion design' },
  { value: 'Autre', label: 'Autre chose' },
]
