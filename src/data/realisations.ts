// ============================================================
// RÉALISATIONS
// Légendes d'origine du profil AlloVoisins. Pour afficher une photo :
// dépose le fichier dans public/images/realisations/ puis renseigne
// `image` (ex. "/images/realisations/courroie-bosch.jpg").
// Une entrée SANS image n'est pas affichée ; sans aucune image, toute la
// section disparaît. Utilise les photos ORIGINALES du réparateur.
// ============================================================

export interface Realisation {
  caption: string;
  image?: string;
  width?: number;
  height?: number;
}

export const REALISATIONS: Realisation[] = [
  { caption: "Remplacement courroie — sèche-linge Bosch" },
  // Légende d'origine "Lv miele" : à préciser avec le réparateur.
  { caption: "Lv miele" },
  { caption: "Remplacement manchette de hublot — lave-linge LG" },
  { caption: "Remplacement pompe de cyclage — lave-vaisselle" },
  { caption: "Remplacement de la carte électronique — table à induction" },
];
