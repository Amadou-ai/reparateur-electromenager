// FAQ. Une réponse à `null` n'est pas affichée : à compléter par le
// réparateur (ce sont ses conditions commerciales, je ne les invente pas).
export interface Faq {
  q: string;
  a: string | null;
}

export const FAQ: Faq[] = [
  {
    q: "Quels appareils réparez-vous ?",
    a: "Lave-linge, lave-vaisselle, sèche-linge, four et plaque de cuisson, réfrigérateur et congélateur.",
  },
  {
    q: "Comment se passe le devis ?",
    a: "Le devis se fait par téléphone ou en vidéo. Décrivez la panne dans la fiche, puis envoyez photos ou vidéo dans la conversation WhatsApp.",
  },
  {
    q: "Dans quelles villes intervenez-vous ?",
    a: "Basé à Saint-Denis (93), le technicien intervient dans toute l'Île-de-France.",
  },
  {
    q: "Intervenez-vous le week-end ?",
    a: "Le technicien affiche une disponibilité 7j/7 sur son profil AlloVoisins. Indiquez votre créneau préféré dans la fiche, il sera confirmé par message.",
  },
  // ---- À COMPLÉTER par le réparateur (masquées tant que `a` est null) ----
  { q: "Le devis est-il gratuit ?", a: null },
  { q: "Combien coûte le déplacement ?", a: null },
  { q: "Faut-il fournir la pièce détachée ?", a: null },
  { q: "Que se passe-t-il si l'appareil n'est pas réparable ?", a: null },
];
