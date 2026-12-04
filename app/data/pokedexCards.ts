export type CardRarity = "COMMON" | "SECRET RARE";

export interface CardMove {
  name: string;
  metric: string;
  cost: number; // 1–3 energy pips
  description: string;
}

export interface PokedexCard {
  id: string;
  number: string; // "001/005" .. "005/005", "006/005 ★"
  name: string;
  subtitle: string;
  rarity: CardRarity;
  element: string;
  hp: string;
  image: string;
  accentColor: string;
  secondaryColor: string;
  frameTint: string;
  moves: [CardMove, CardMove];
  flavor: string;
  weight: number; // Base gacha probability weight
}

export const POKEDEX_CARDS: PokedexCard[] = [
  {
    id: "ragmon",
    number: "001/005",
    name: "RAGMON",
    subtitle: "Vector-Lens Document Spirit",
    rarity: "COMMON",
    element: "PSYCHIC · AI",
    hp: "120",
    image: "/images/cards/ragmon.jpg",
    accentColor: "#A5A1F5",
    secondaryColor: "#7CE8FF",
    frameTint: "#1a1829",
    moves: [
      {
        name: "Hybrid Recall",
        metric: "95%",
        cost: 2,
        description: "Fuses Qdrant dense vectors & BM25 to cite the exact PDF page.",
      },
      {
        name: "Tesseract Scan",
        metric: "OCR",
        cost: 1,
        description: "Decodes scanned DOCX & PDF sheets via Inngest workflows.",
      },
    ],
    flavor: "Reads a thousand scanned documents in one gulp and never hallucinates a citation.",
    weight: 17.6,
  },
  {
    id: "voltix",
    number: "002/005",
    name: "VOLTIX",
    subtitle: "Factory Telemetry Automaton",
    rarity: "COMMON",
    element: "ELECTRIC · OT",
    hp: "140",
    image: "/images/cards/voltix.jpg",
    accentColor: "#F7C46C",
    secondaryColor: "#CBEF6C",
    frameTint: "#211d15",
    moves: [
      {
        name: "TCP Surge",
        metric: "22×",
        cost: 2,
        description: "Links 22 Mitsubishi PLCs & HMIs straight to live web telemetry.",
      },
      {
        name: "Torque Anomaly",
        metric: "LSTM",
        cost: 2,
        description: "Detects Auto Bellow defects early with deep learning autoencoders.",
      },
    ],
    flavor: "Born inside Karawang control cabinets. Never drops a single industrial packet.",
    weight: 17.6,
  },
  {
    id: "arsy-mk2",
    number: "003/005",
    name: "ARSY-MK2",
    subtitle: "Autonomous Marine Buoy",
    rarity: "COMMON",
    element: "WATER · ROBOTICS",
    hp: "130",
    image: "/images/cards/arsy.jpg",
    accentColor: "#7CE8FF",
    secondaryColor: "#60A5FA",
    frameTint: "#131d26",
    moves: [
      {
        name: "Auto Return-to-Home",
        metric: "GPS",
        cost: 2,
        description: "Navigates open coastal waters back to base with vision lock.",
      },
      {
        name: "3D Feather Shell",
        metric: "-40%",
        cost: 1,
        description: "Custom 3D-printed ergonomic controller trims 40% carry weight.",
      },
    ],
    flavor: "Patrols Semarang waters with a single optical eye and steady propulsion.",
    weight: 17.6,
  },
  {
    id: "thermalux",
    number: "004/005",
    name: "THERMALUX",
    subtitle: "Infrared HVAC Sentinel",
    rarity: "COMMON",
    element: "FIRE · VISION",
    hp: "110",
    image: "/images/cards/thermalux.jpg",
    accentColor: "#F49B8B",
    secondaryColor: "#F7C46C",
    frameTint: "#241718",
    moves: [
      {
        name: "Thermal Map",
        metric: "ZONE",
        cost: 1,
        description: "Tracks real-time multi-zone room heat signatures effortlessly.",
      },
      {
        name: "Eco Cool Overdrive",
        metric: "-20%",
        cost: 2,
        description: "Balances AC load dynamically via SQL API, cutting power by 20%.",
      },
    ],
    flavor: "Perches silently in dark rooms, sensing every stray degree of wasted heat.",
    weight: 17.6,
  },
  {
    id: "critipath",
    number: "005/005",
    name: "CRITIPATH",
    subtitle: "SDLC Release Tactician",
    rarity: "COMMON",
    element: "STEEL · STRATEGY",
    hp: "150",
    image: "/images/cards/critipath.jpg",
    accentColor: "#D4D4D8",
    secondaryColor: "#CBEF6C",
    frameTint: "#18191e",
    moves: [
      {
        name: "Critical Path Rush",
        metric: "-11W",
        cost: 2,
        description: "Orchestrates 4 streams & 8,904 test cases to beat launch by 11 weeks.",
      },
      {
        name: "Zero-Freeze Guard",
        metric: "239K",
        cost: 2,
        description: "Validates 239K+ DB migration records & REST/SOA APIs cleanly.",
      },
    ],
    flavor: "Turns chaotic 241-day enterprise schedules into clockwork precision.",
    weight: 17.6,
  },
  {
    id: "kevin-sr",
    number: "006/005 ★",
    name: "KEVIN · THE ARCHITECT",
    subtitle: "SUPPORTER · FULL-ART SECRET RARE",
    rarity: "SECRET RARE",
    element: "PRISM · OT×IT",
    hp: "2026",
    image: "/images/cards/kevin_sr.jpg",
    accentColor: "#CBEF6C",
    secondaryColor: "#A5A1F5",
    frameTint: "#111116",
    moves: [
      {
        name: "Recruiter's Blessing",
        metric: "100%",
        cost: 3,
        description: "Bridges Industrial Automation, Full-Stack Web, AI & Enterprise SDLC.",
      },
      {
        name: "Ship On Time",
        metric: "EX",
        cost: 2,
        description: "2026 ITS Graduate (GPA 3.51) · Ready to build impactful systems.",
      },
    ],
    flavor: "1-of-1 Prismatic Edition. Pull this card to unlock the Direct Say-Hi Easter Egg!",
    weight: 12.0,
  },
];

export const SECRET_RARE_ID = "kevin-sr";
export const PITY_THRESHOLD = 5; // Guaranteed Secret Rare on the 6th pull without one

/**
 * Weighted gacha roll with soft pity so visitors always experience pulling the Secret Rare
 * within at most 6 packs while keeping true RNG excitement.
 */
export function rollPokedexCard(
  pullsSinceSecret: number,
  lastCardId: string | null
): PokedexCard {
  const secretCard = POKEDEX_CARDS.find((c) => c.id === SECRET_RARE_ID)!;

  if (pullsSinceSecret >= PITY_THRESHOLD) {
    return secretCard;
  }

  // Slight boost to unseen/different common cards to reduce annoying back-to-back dupes
  const weighted = POKEDEX_CARDS.map((card) => ({
    card,
    w: card.id === lastCardId ? card.weight * 0.45 : card.weight,
  }));

  const total = weighted.reduce((acc, item) => acc + item.w, 0);
  let roll = Math.random() * total;
  for (const item of weighted) {
    roll -= item.w;
    if (roll <= 0) return item.card;
  }
  return POKEDEX_CARDS[0];
}
