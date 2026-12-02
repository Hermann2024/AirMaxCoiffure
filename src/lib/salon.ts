export const SALON = {
  name: "AirMax",
  fullName: "AirMax Coiffure",
  owner: "Pythagore",
  phone: "07 58 91 12 07",
  phoneTel: "+33758911207",
  address: "242 Rue des Postes",
  city: "59000 Lille",
  area: "Porte des Postes",
  /** Adresse complète affichée sur le site */
  fullAddress: "242 Rue des Postes, 59000 Lille — Porte des Postes",
  email: "contact@airmax-coiffure.fr",
  hours: {
    label: "Mar – Sam · 10h – 19h",
    closedDays: [0, 1] as number[], // dimanche, lundi
    open: 10,
    close: 19,
  },
  tabletPin: "1207",
} as const;

export type Service = {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
};

export const SERVICES: Service[] = [
  {
    id: "coupe-homme",
    name: "Coupe Homme",
    description: "Coupe classique ou moderne, finition soignée",
    duration: 30,
    price: 15,
  },
  {
    id: "degrade",
    name: "Dégradé",
    description: "Fade, contours et dégradé précis",
    duration: 30,
    price: 12,
  },
  {
    id: "barbe",
    name: "Barbe",
    description: "Taille, contours et entretien de barbe",
    duration: 20,
    price: 10,
  },
  {
    id: "coupe-barbe",
    name: "Coupe + Barbe",
    description: "Prestation complète tête et barbe",
    duration: 45,
    price: 22,
  },
  {
    id: "enfant",
    name: "Coupe Enfant",
    description: "Coupe douce pour les plus jeunes (−12 ans)",
    duration: 25,
    price: 10,
  },
  {
    id: "soin",
    name: "Soin / Brushing",
    description: "Soin capillaire et mise en forme",
    duration: 40,
    price: 18,
  },
  {
    id: "coloration",
    name: "Coloration",
    description: "Coloration et mise en valeur de la chevelure",
    duration: 45,
    price: 20,
  },
];

export function getService(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}
