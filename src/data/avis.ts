// ============================================================
// AVIS ALLOVOISINS
// Ici : auteur, date, note et compliment (relevés le 1er décembre 2026).
// Le TEXTE n'est volontairement pas rempli : copie-le MOT POUR MOT depuis
// le profil AlloVoisins à la place de "À COLLER MOT POUR MOT".
// Un avis dont le texte n'est pas rempli n'est PAS affiché sur le site.
// ⚠️ Relis les CGU d'AlloVoisins avant de réutiliser leurs avis.
// ============================================================

export const AVIS_PLACEHOLDER = "À COLLER MOT POUR MOT";

export interface Avis {
  auteur: string;
  date: string;
  note: number;
  compliment: string;
  texte: string;
}

export const AVIS: Avis[] = [
  {
    auteur: "Banon D.",
    date: "25 nov. 2026",
    note: 5,
    compliment: "Expert dans son domaine",
    texte: "très professionnel, ponctuelle, il m'a donné des bon conseils pour garder mon four encore plusieurs années. merci à très bientôt je recommande à 100/100",
  },
  {
    auteur: "Angelique D.",
    date: "24 nov. 2026",
    note: 5,
    compliment: "Expert dans son domaine",
    texte: "Excellent boulot efficace rapide respectueux je recommande vivement.",
  },
  {
    auteur: "Wael S.",
    date: "22 nov. 2026",
    note: 5,
    compliment: "Très sympathique",
    texte: "Très sympathique, honnête et extrêmement réactif. Je recommande vivement ! ",
  },
  {
    auteur: "Youssef S.",
    date: "22 nov. 2026",
    note: 5,
    compliment: "Expert dans son domaine",
    texte: "Excellent ! très professionnel 20/20.",
  },
  {
    auteur: "Oumayma E.",
    date: "16 nov. 2026",
    note: 5,
    compliment: "Très sympathique",
    texte: "A le sens du service , travail propre et soigné . Je recommande !",
  },
  {
    auteur: "Larissa A.",
    date: "15 nov. 2026",
    note: 5,
    compliment: "Très sympathique",
    texte: AVIS_PLACEHOLDER,
  },
];
