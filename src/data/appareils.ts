// Liste EXACTE des appareils réparés (source : profil AlloVoisins).
// Ne rien ajouter sans confirmation du réparateur.
export interface Appareil {
  name: string;
  detail: string;
  icon: "washer" | "dishwasher" | "dryer" | "oven" | "fridge";
}

export const APPAREILS: Appareil[] = [
  {
    name: "Lave-linge",
    detail: "Essorage, vidange, bruit anormal, panne électrique",
    icon: "washer",
  },
  {
    name: "Lave-vaisselle",
    detail: "Vidange bloquée, fuite, ne démarre plus",
    icon: "dishwasher",
  },
  {
    name: "Sèche-linge",
    detail: "Ne chauffe plus, tambour bloqué, filtre",
    icon: "dryer",
  },
  {
    name: "Four & plaque de cuisson",
    detail: "Chauffe irrégulière, résistance, allumage",
    icon: "oven",
  },
  {
    name: "Réfrigérateur & congélateur",
    detail: "Ne refroidit plus, givre excessif, fuite",
    icon: "fridge",
  },
];

// Options du select du formulaire (+ "Autre" ajouté dans le composant)
export const FORM_OPTIONS = [
  "Lave-linge",
  "Lave-vaisselle",
  "Sèche-linge",
  "Four / plaque de cuisson",
  "Réfrigérateur / congélateur",
];
