import divineCover from '../assets/projects/divine-cover.webp'
import divineDesktop from '../assets/projects/divine-desktop.webp'
import divineMobile from '../assets/projects/divine-mobile.webp'
import pyrexCover from '../assets/projects/pyrex-cover.webp'
import pyrexDesktop from '../assets/projects/pyrex-desktop.webp'
import pyrexMobile from '../assets/projects/pyrex-mobile.webp'
import aximeCover from '../assets/projects/axime-cover.webp'
import aximeDesktop from '../assets/projects/axime-desktop.webp'
import aximeMobile from '../assets/projects/axime-mobile.webp'
import novaframeCover from '../assets/projects/novaframe-cover.webp'
import novaframeDesktop from '../assets/projects/novaframe-desktop.webp'
import novaframeMobile from '../assets/projects/novaframe-mobile.webp'
import apaiCover from '../assets/projects/apai-cover.webp'
import apaiDesktop from '../assets/projects/apai-desktop.webp'
import apaiMobile from '../assets/projects/apai-mobile.webp'
import tchaibouCover from '../assets/projects/tchaibou-cover.webp'
import tchaibouDesktop from '../assets/projects/tchaibou-desktop.webp'
import tchaibouMobile from '../assets/projects/tchaibou-mobile.webp'
import cermaCover from '../assets/projects/cerma-cover.webp'
import cermaDesktop from '../assets/projects/cerma-desktop.webp'
import cermaMobile from '../assets/projects/cerma-mobile.webp'

/*
 * Les projets affichés dans la section « Projets », dans l'ordre (le premier est ouvert au départ).
 *
 * - color  : la couleur du projet (fond au survol, pastille, contour de l'aperçu).
 * - image  : l'image du projet (maquette ordinateur + téléphone, format 16:11). Utilisée pour l'aperçu au survol.
 * - pages  : { desktop, mobile } — captures de la page entière. Dans la fiche ouverte, elles défilent
 *            dans un cadre de navigateur et de téléphone (au survol sur ordinateur, toutes seules sur mobile).
 *            Sans `pages`, la fiche affiche `image` (ou, à défaut, une carte à la couleur du projet).
 * - demo   : lien du site. `live: true` affiche « Voir le site » au lieu de « Voir la démo ».
 *            null = pas de lien (projet en local) : aucun bouton n'est affiché.
 * - github : lien du code. '' = pas encore renseigné (masqué en ligne), null = sans objet (ex. site WordPress).
 *
 * Pour ajouter un projet : mets ses images dans src/assets/projects/, importe-les en haut de ce fichier,
 * puis copie un bloc ci-dessous.
 */

export const projects = [
  {
    slug: 'axime',
    color: '#0E4A36',
    name: 'Aximɛ',
    kind: 'Plateforme de livraison',
    stack: ['Laravel', 'React', 'MySQL'],
    description:
      "« Au marché » en fon. Une plateforme de livraison multi-boutiques à Cotonou : restaurants, marchés, supérettes et boutiques de mode réunis au même endroit, paiement en espèces à la livraison et suivi de la commande en direct. Quatre espaces distincts (client, boutique, livreur, administration) et des e-mails envoyés à chaque étape. Projet présenté au programme NEXT IMPACT de Sèmè City.",
    image: aximeCover,
    pages: { desktop: aximeDesktop, mobile: aximeMobile },
    demo: 'https://axime.onrender.com',
    live: true,
    github: '',
  },
  {
    slug: 'novaframe',
    color: '#C8961A',
    name: 'NovaFrame',
    kind: 'SaaS · vidéo',
    stack: ['Laravel', 'React', 'Inertia', 'MySQL'],
    description:
      "Un service en ligne de publicités vidéo pour les commerçants. Le client choisit un style, envoie ses photos et paie en Mobile Money ou par carte : sa vidéo est livrée en 2 heures dans son espace client. Parcours de commande guidé, paiement en ligne, administration et suivi des commandes.",
    image: novaframeCover,
    pages: { desktop: novaframeDesktop, mobile: novaframeMobile },
    demo: 'https://novaframe.click',
    live: true,
    github: null,
  },
  {
    slug: 'pyrex-apple',
    color: '#C9A227',
    name: 'Pyrex Apple',
    kind: 'Boutique en ligne',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    description:
      "La boutique en ligne de Pyrex Apple à Zongo (Cotonou) : iPhone, MacBook et Samsung Galaxy neufs ou reconditionnés. Catalogue par catégorie, estimation de la reprise de l'ancien téléphone, appareils testés devant le client et commande directe sur WhatsApp.",
    image: pyrexCover,
    pages: { desktop: pyrexDesktop, mobile: pyrexMobile },
    demo: 'https://pyrex-apple.vercel.app',
    live: true,
    github: null,
  },
  {
    slug: 'divine-esthetique',
    color: '#8A6D3B',
    name: 'Divine Esthétique',
    kind: 'Site vitrine',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    description:
      "Le site d'un institut de beauté à Abomey-Calavi : soins du visage, massages, gommage, pédicure, manucure et épilation, avec la carte des tarifs, des rituels combinés et une galerie de l'institut. Un design doux et élégant, et la prise de rendez-vous directe sur WhatsApp.",
    image: divineCover,
    pages: { desktop: divineDesktop, mobile: divineMobile },
    demo: 'https://divine-esthetique.vercel.app',
    live: true,
    github: null,
  },
  {
    slug: 'apai-benin',
    color: '#2C5AA0',
    name: 'APAI-Bénin',
    kind: 'Site associatif',
    stack: ['WordPress', 'Elementor'],
    description:
      "Le site de l'Association Professionnelle des Agents Immobiliers du Bénin. Il présente l'association, ses valeurs et ses domaines d'intervention, invite les agents à devenir membres et publie des articles sur la profession.",
    image: apaiCover,
    pages: { desktop: apaiDesktop, mobile: apaiMobile },
    demo: 'https://apai-benin.org',
    live: true,
    github: null,
  },
  {
    slug: 'tchaibou-textiles',
    color: '#B8913F',
    name: 'Tchaïbou Textiles',
    kind: 'E-commerce',
    stack: ['WordPress', 'WooCommerce'],
    description:
      "La boutique en ligne de Tchaïbou Textiles, une marque de tissus haut de gamme installée à Calavi. Catalogue par matière (Bazin, Lin, Velours, Brocart), nouveautés, vente au détail et en gros, paiement par Mobile Money ou carte bancaire et livraison au Bénin comme à l'international.",
    image: tchaibouCover,
    pages: { desktop: tchaibouDesktop, mobile: tchaibouMobile },
    demo: 'https://hyacinthe.sacomdigitalagency.com',
    live: true,
    github: null,
  },
  {
    slug: 'cerma-microfinance',
    color: '#1B7A7A',
    name: 'CERMA Microfinance',
    kind: 'Site vitrine',
    stack: ['WordPress'],
    description:
      "Le site de CERMA Microfinance, une institution de microfinance au Bénin. Il présente ses solutions de crédit et d'épargne, ses chiffres clés et son accompagnement, avec des témoignages de clients et un accès direct à la demande de crédit.",
    image: cermaCover,
    pages: { desktop: cermaDesktop, mobile: cermaMobile },
    demo: 'https://cermamicrofinance.sacomdigitalagency.com',
    live: true,
    github: null,
  },


]
