// Tous les textes français de la vitrine (accueil, en-tête, pied de page, 404).
// Une version anglaise reprendra les mêmes clés (src/i18n/en.ts, plus tard).
//
// Les espaces insécables s'écrivent \u00a0 (avant « : ? ! » et entre un nombre
// et son unité). Les liens vivent dans src/lib/liens.ts, les images dans les
// composants : ici, seulement du texte.
//
// Restent dans le code, pour l'instant :
// - les scripts du navigateur : libellés du bouton de menu mobile
//   (Header.astro) et format du montant animé « −3,48 € » (Benefits.astro) ;
// - les pages du blog (le blog n'est pas traduit) ;
// - les citations des clientes (src/data/temoignages.ts).

export const fr = {
  base: {
    imagePartageAlt: 'Knead, logiciel de gestion pour la pâtisserie : sachez enfin ce que chaque gâteau vous rapporte.',
    allerAuContenu: 'Aller au contenu',
  },

  pages: {
    accueil: {
      titre: 'Knead — Logiciel de gestion pour pâtissiers : coûts, marges, commandes',
      description: 'Le logiciel de gestion conçu par un chef pâtissier : scan de factures, coût de revient, marges en temps réel, commandes et planning. Essai gratuit 7 jours, sans CB.',
    },
    introuvable: {
      titre: 'Page introuvable — Knead',
      description: "Cette page n'existe pas ou a été déplacée.",
      h1: "Cette page n'existe pas.",
      texte: "Le lien est peut-être ancien, ou l'adresse contient une erreur.",
      retour: "Retour à l'accueil",
      blog: 'Lire le blog',
    },
  },

  header: {
    navigation: 'Navigation principale',
    fonctionnalites: 'Fonctionnalités',
    tarifs: 'Tarifs',
    blog: 'Blog',
    faq: 'FAQ',
    essai: 'Essai gratuit',
    ouvrirMenu: 'Ouvrir le menu',
  },

  hero: {
    factureTitre: 'Facture fournisseur',
    factureLignes: [
      { nom: 'Beurre de tourage', prix: '9,85\u00a0€/kg' },
      { nom: 'Crème 35\u00a0%', prix: '4,35\u00a0€/L' },
      { nom: 'Chocolat noir 70\u00a0%', prix: '13,50\u00a0€/kg' },
    ],
    badgeNom: 'Création',
    badgeValeur: '+39,50\u00a0€',
    surtitre: 'Conçu par un pâtissier, pour les pâtissier·ères',
    titreDebut: 'Sachez enfin ce que chaque gâteau ',
    titreMarque: 'vous rapporte.',
    chapeau: "Photographiez vos factures\u00a0: Knead met vos prix d'achat à jour et recalcule la marge de chaque recette.",
    cta: 'Essai gratuit 7 jours',
    note: 'Sans carte bancaire. Sans installation.',
    captureAlt: 'Tableau de bord Knead : production du jour, commandes à venir et stocks à commander',
  },

  // Les trois bénéfices de la citation mise en avant. `passage` doit figurer
  // MOT POUR MOT dans l'extrait du témoignage (src/data/temoignages.ts) : c'est
  // lui qui se surligne.
  preuve: {
    avantages: [
      { titre: 'Gain de temps', texte: 'Photographiez la facture, rien à ressaisir.', passage: 'gagner du temps' },
      { titre: 'Clarté', texte: 'Le coût de chaque recette, au centime.', passage: 'voir plus clair' },
      { titre: 'Marges contrôlées', texte: 'Un prix change, vos marges se recalculent.', passage: 'ne pas travailler à perte' },
    ],
  },

  probleme: {
    titreLignes: ['Un ingrédient augmente.', 'Combien gagnez-vous sur chaque gâteau\u00a0?'],
    intro: 'Le prix tient dans votre tête, le coût dans un vieux fichier Excel. Et le dimanche soir, vous refaites les calculs sans être sûr du résultat.',
    points: [
      { titre: "Vos prix d'achat bougent.", texte: 'Beurre, crème, chocolat\u00a0: un coût calculé une fois pour toutes devient vite faux.' },
      { titre: "Votre temps n'apparaît nulle part.", texte: "C'est pourtant le poste le plus lourd d'une production artisanale." },
      { titre: 'Vous découvrez le problème trop tard.', texte: 'Quand la trésorerie baisse, le mal est déjà fait.' },
      { titre: 'Et la production ne prévient pas.', texte: 'Une commande oubliée, et la journée déraille.' },
    ],
    exempleTitre: 'Entremets 6\u00a0personnes, vendu 30\u00a0€',
    exempleSousTitre: 'Le même gâteau, compté de deux façons.',
    exempleLien: 'Lire le calcul complet',
    compte: {
      label: "Avec les seuls ingrédients et l'emballage",
      montant: '+21,00\u00a0€',
      detail: 'Coût compté\u00a0: 9,00\u00a0€',
    },
    reel: {
      etiquette: 'Vente à perte',
      label: 'Avec le temps, les pertes et les charges',
      montant: '−3,48\u00a0€',
      detail: 'Coût réel\u00a0: 33,48\u00a0€',
    },
    suite: "Et si c'était le cas de l'un de vos gâteaux\u00a0?",
  },

  benefices: {
    titre: 'Ce que Knead change dans votre semaine',
    facture: {
      titre: 'Photographiez la facture, vos prix se mettent à jour',
      texte: 'Knead lit la facture et met vos fiches à jour.',
      alt: "Résultat du scan d'une facture dans Knead : quatre ingrédients détectés, dont le beurre de tourage en hausse de 0,85 € et la crème de 0,15 €.",
      pastilleNom: 'Beurre de tourage',
      pastilleValeur: '+0,85\u00a0€/kg',
    },
    marges: {
      titre: "Repérez ce qui vous fait perdre de l'argent",
      texte: 'Temps de travail et pertes compris.',
      alt: "Fiche d'un entremets dans Knead : coût total 33,48 €, prix de vente 30 €, marge de −3,48 € par pièce.",
      pastilleNom: 'Marge par entremets',
      pastilleValeur: '−3,48\u00a0€',
    },
    semaine: {
      titre: 'Votre semaine de production, jour par jour',
      texte: 'Chaque commande au bon jour.',
      alt: 'Production de la semaine dans Knead : chaque jour, les recettes à produire et leurs quantités.',
      altTelephone: 'Le planning de production de Knead affiché sur téléphone.',
    },
    stocks: {
      titre: 'Prévenu avant la rupture',
      texte: 'Une commande dépasse votre stock\u00a0? Knead vous dit quoi racheter.',
      alt: "Alerte de Knead à l'enregistrement d'une commande : stock insuffisant, 100 g de poudre d'amande manquants.",
      altListe: "Liste « À commander » : 100 g de poudre d'amande et 250 g de sucre semoule.",
    },
    etAussi: 'Et aussi',
    aussi: ['Seuil de rentabilité', 'Devis et factures', 'Suivi des pertes', 'Hygiène et PMS', 'Assistant intégré'],
    cta: 'Essai gratuit 7 jours',
  },

  etapes: {
    titre: 'Vos vraies marges en trois étapes',
    liste: [
      { titre: 'Photographiez vos factures', texte: 'Vos ingrédients et vos prix se créent tout seuls. Rien à ressaisir.', alt: 'Knead sur téléphone : le bouton Photographier pour scanner une facture fournisseur.' },
      { titre: 'Ajoutez vos recettes', texte: 'Scannez-les ou saisissez-les. Knead calcule le coût de chacune, au centime.', alt: "Ingrédients d'une recette dans Knead, chacun avec sa quantité en grammes." },
      { titre: 'Ajustez vos prix', texte: 'Vous voyez ce qui rapporte et ce qui coûte, et vous décidez en connaissance de cause.', alt: "Analyse recette par recette dans Knead : l'entremets perd 3,48 € par pièce, soit −12 % de marge ; le flan, la tarte citron et le saint-honoré sont à plus de 50 % de marge." },
    ],
  },

  histoire: {
    photoAlt: "Hubert Le Dorven en train de pocher la crème d'un Saint-Honoré dans son laboratoire",
    titreLignes: ['17 ans en pâtisserie.', '17 ans à détester Excel.'],
    paragraphes: [
      "Pendant des années, je n'ai jamais su précisément ma marge sur chaque création. Mes food costs, je les faisais le dimanche soir, en pestant.",
      "Travailler seul, c'est aussi gérer les stocks, les commandes, la production et les factures. Tout, en même temps.",
      "Alors j'ai construit l'outil que j'aurais voulu avoir\u00a0: je photographie une facture, mes ingrédients se mettent à jour et mes marges se recalculent.",
    ],
    signatureNom: 'Hubert Le Dorven',
    signatureRole: 'Pâtissier depuis 17 ans, fondateur de Knead',
  },

  temoignages: {
    titre: "Ce qu'en disent celles et ceux qui l'utilisent",
    aVous: "À vous d'essayer.",
    cta: 'Essai gratuit 7 jours',
  },

  // Les montants viendront de la grille de l'app (PR 2). Le prix s'écrit
  // avant + montant + après, puis la période en petit : « 49 €/mois ».
  tarifs: {
    titre: 'Commencez seul, ajoutez votre équipe quand vous voulez',
    prixAvant: '',
    prixApres: '\u00a0€',
    parMois: '/mois',
    surDevis: 'Sur devis',
    formules: {
      solo: {
        nom: 'Solo',
        etiquette: 'Populaire',
        prix: '49',
        annuel: 'ou 470 €/an, soit −20 %',
        pointsForts: ['1 utilisateur', '15 scans IA par mois (factures et recettes)', 'Recettes, coûts et marges', 'Import des commandes Shopify en un clic', 'Support par email'],
        cta: 'Essai gratuit 7 jours',
        note: "Aucune carte bancaire pour l'essai de 7 jours.",
      },
      equipe: {
        nom: 'Équipe',
        prix: '89',
        annuel: 'ou 854 €/an, soit −20 %',
        offre: 'Offre de lancement : 1 mois offert',
        pointsForts: ['Toutes les fonctionnalités Solo', '20 scans IA par jour (factures et recettes)', 'Comptes pour votre équipe', 'Support prioritaire'],
        cta: 'Commencer, 1 mois offert',
        note: 'Carte bancaire demandée à la souscription. Aucun débit avant 30 jours, annulation en un clic.',
      },
      multi: {
        nom: 'Multi-boutiques',
        annuel: 'Réseaux et franchises',
        pointsForts: ['Toutes les fonctionnalités Équipe', 'Utilisateurs illimités', 'Boutiques illimitées', 'Accompagnement dédié'],
        cta: 'Demander un devis',
      },
    },
    apres: 'Annulation à tout moment. Base de données hébergée à Paris.',
  },

  // Source unique de la FAQ : le texte visible et le balisage Schema.org en
  // sont générés, pour qu'ils ne puissent pas diverger.
  faq: {
    titre: 'Vos questions, avant de vous lancer',
    questions: [
      {
        question: "L'essai est-il vraiment gratuit ?",
        reponse: 'Oui. Vous testez Knead pendant 7 jours, sans carte bancaire, et vous ne payez que si vous décidez de continuer. Si vous choisissez la formule Équipe, le premier mois est offert : la carte est demandée, mais rien n\'est prélevé avant 30 jours.',
      },
      {
        question: "Je ne suis pas à l'aise avec l'informatique. C'est compliqué ?",
        reponse: "Knead a été pensé par un pâtissier, pas par un comptable. Tout se passe dans votre navigateur, sans installation, et l'assistant intégré répond à vos questions au fur et à mesure.",
      },
      {
        question: 'Comment fonctionne le scan de factures ?',
        reponse: "Vous photographiez une facture fournisseur. L'IA lit les ingrédients et les prix, crée ou met à jour vos fiches, puis recalcule vos marges.",
      },
      {
        question: 'Puis-je connecter ma boutique Shopify ?',
        reponse: 'Oui. Vous importez vos commandes Shopify dans Knead en un clic.',
      },
      {
        question: 'Mes données sont-elles en sécurité ?',
        reponse: "Votre base de données est hébergée à Paris et vos données vous appartiennent. Vous pouvez les exporter à tout moment. Certains prestataires, pour le paiement, l'envoi d'e-mails ou l'IA, sont établis hors de l'Union européenne : le détail figure dans nos mentions légales.",
      },
      {
        question: 'Et la facture électronique obligatoire ?',
        reponse: "Vos factures Knead respectent déjà les mentions légales françaises. L'obligation d'émission concerne les TPE et les indépendants à partir de septembre 2027. Nous préparons la conformité pour cette échéance : format Factur-X et transmission via une plateforme agréée.",
      },
    ],
    autreQuestion: 'Une autre question\u00a0? ',
    ecrivezNous: 'Écrivez-nous',
  },

  ctaFinal: {
    titre: 'Combien vous rapporte vraiment votre meilleure vente\u00a0?',
    texte: 'Faites le calcul avec vos propres factures, pendant 7 jours gratuits.',
    cta: 'Essai gratuit 7 jours',
    note: 'Sans carte bancaire. Sans installation.',
  },

  piedDePage: {
    devise: 'Tu pâtisses, Knead compte.',
    navigation: 'Pied de page',
    fonctionnalites: 'Fonctionnalités',
    tarifs: 'Tarifs',
    blog: 'Blog',
    faq: 'FAQ',
    contact: 'Contact',
    droits: '© 2026 Knead. Tous droits réservés. ',
    mentions: 'Mentions légales et confidentialité',
  },
};
