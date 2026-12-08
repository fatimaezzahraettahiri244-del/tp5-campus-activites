export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Salle B2',
    description: 'Découverte de la navigation mobile avec Expo Router.',
    capacite: 12,
    inscrits: 9,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Labo Info 1',
    description: 'Apprendre les bases du versionnement avec Git et GitHub.',
    capacite: 18,
    inscrits: 18,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    lieu: 'Amphithéâtre A',
    description: 'Les enjeux et applications modernes de l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Département Sciences',
    description: 'Exploration des équipements de recherche de la FSA.',
    capacite: 15,
    inscrits: 12,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Salle C4',
    description: 'Concevoir des interfaces mobiles ergonomiques et lisibles.',
    capacite: 20,
    inscrits: 11,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Hall Principal',
    description: 'Rencontre avec des entreprises partenaires pour les stages PFE.',
    capacite: 80,
    inscrits: 70,
  },
];