// ============================================================
// CONFIG CENTRALE — toutes les valeurs partagées du site.
// Les valeurs "À_REMPLIR" sont des placeholders : elles s'affichent
// en surbrillance sur la page légale et sont masquées ailleurs.
// ============================================================

export const PLACEHOLDER = "À_REMPLIR";
export const isPlaceholder = (v: string) => v.startsWith(PLACEHOLDER);

export const SITE = {
  // ⚠️ NOM COMMERCIAL — POINT À TRANCHER.
  // Sur AlloVoisins, le réparateur apparaît comme "Diarra Services"
  // (Diarra Ibrahima). Un client qui passe d'un nom à l'autre peut douter
  // que ce soit la même personne, et la page légale doit afficher le nom
  // exact de l'entreprise. Pour changer de nom : modifie ces 3 lignes.
  name: "Diarra Services",
  brandFirst: "Diarra",
  brandRest: "Services",

  // Identité légale (source : profil AlloVoisins)
  legalName: "Diarra Ibrahima",
  tradeNameAlloVoisins: "Diarra Services",
  legalForm: "Entrepreneur individuel",
  // À VÉRIFIER sur https://annuaire-entreprises.data.gouv.fr : le profil
  // indique une entreprise créée en août 2026 alors que l'inscription
  // AlloVoisins date de septembre 2025.
  siret: "108 842 394 00018",
  insurance: "Responsabilité civile professionnelle",
  insurer: PLACEHOLDER,
  mediator: PLACEHOLDER,

  // Localisation
  city: "Saint-Denis",
  department: "93",
  region: "Île-de-France",

  // Contact
  whatsapp: "33695758555", // format international SANS le "+"
  phoneDisplay: "06 95 75 85 55",
  phoneTel: "+33695758555",
  email: PLACEHOLDER,
  address: PLACEHOLDER, // adresse complète (mentions légales uniquement)

  // URL publique du site. Adresse Cloudflare actuelle : remplace-la
  // par le nom de domaine définitif une fois acheté.
  url: "https://reparateur-electromenager.aamadoubarry502.workers.dev",

  // Disponibilité affichée sur le profil AlloVoisins ("Disponible 24h/24").
  // À confirmer avec lui : si ce n'est pas réaliste, change ces valeurs.
  hours: {
    label: "7j/7",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },

  // Hébergeur (adresse à vérifier sur le site officiel de Cloudflare)
  hosting: {
    name: "Cloudflare, Inc.",
    address: "101 Townsend St, San Francisco, CA 94107, États-Unis",
  },

  // Photo du hero. ⚠️ Photo de banque d'images : pour la remplacer par une
  // vraie photo du réparateur, change uniquement `src` (et width/height).
  heroImage: {
    src: "/images/technicien-reparation.png",
    alt: "Technicien en intervention sur un lave-linge ouvert, à domicile",
    caption: "Intervention à domicile — lave-linge",
    width: 850,
    height: 523,
  },

  google: {
    // Lien du profil : Google Maps > ton établissement > Partager > Copier le lien
    profileUrl: "https://share.google/ncAytVy7EnrT0qRZ3",
    // Lien direct "laisser un avis" : Google Business Profile > Demander des avis
    // > copier le lien (du type https://g.page/r/XXXX/review)
    reviewUrl: "https://share.google/ncAytVy7EnrT0qRZ3",
  },

  // Données publiques du profil AlloVoisins (instantané daté)
  allovoisins: {
    profileUrl: "https://www.allovoisins.com/p/diarraservices",
    reviewsUrl: "https://www.allovoisins.com/p/diarraservices#avis",
    rating: "4,9",
    reviewCount: 379,
    connections: 4150,
    responseMinutes: 8,
    asOf: "1er décembre 2026",
    distribution: [
      { stars: 5, pct: 94 },
      { stars: 4, pct: 3 },
      { stars: 3, pct: 1 },
      { stars: 2, pct: 0 },
      { stars: 1, pct: 2 },
    ],
    compliments: [
      { label: "Expert dans son domaine", count: 119 },
      { label: "Super réactif", count: 64 },
      { label: "Très sympathique", count: 45 },
      { label: "Excellent rapport qualité/prix", count: 38 },
      { label: "Très soigneux", count: 23 },
    ],
  },
};

export const fmt = (n: number) => n.toLocaleString("fr-FR");
