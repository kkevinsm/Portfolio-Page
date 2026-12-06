export type CardRarity = "COMMON" | "SECRET RARE";
export type EnergyType =
  | "psychic"
  | "electric"
  | "water"
  | "fire"
  | "metal"
  | "colorless";

export interface CardMove {
  name: string;
  metric: string;
  cost: EnergyType[];
  description: string;
}

export interface PokedexCard {
  id: string;
  number: string; // "001/005" .. "005/005", "006/005 ★"
  name: string;
  stageLabel: string; // "BASIC" or "TRAINER"
  subtitle: string; // Pokédex species line
  dexSpec: string; // e.g. NO. 001  Vector Spirit  HT: 1'8"  WT: 12.4 lbs.
  rarity: CardRarity;
  energyType: EnergyType;
  hp: string;
  image: string;
  accentColor: string;
  weakness: { type: EnergyType; mult: string };
  resistance: { type: EnergyType; val: string } | null;
  retreat: number;
  illustrator: string;
  moves: [CardMove, CardMove];
  flavor: string;
  weight: number; // Out of 100: 35% each Common (70%), 30% Secret Rare
}

export const POKEDEX_CARDS: PokedexCard[] = [
  {
    id: "ragmon",
    number: "001/002",
    name: "Ragmon",
    stageLabel: "BASIC",
    subtitle: "Vector Spirit",
    dexSpec: "NO. 001  Vector Spirit  HT: 1'8\"  WT: 12.4 lbs.",
    rarity: "COMMON",
    energyType: "psychic",
    hp: "70",
    image: "/images/cards/ragmon.jpg",
    accentColor: "#A5A1F5",
    weakness: { type: "metal", mult: "×2" },
    resistance: null,
    retreat: 1,
    illustrator: "kev.studio",
    moves: [
      {
        name: "Tesseract Scan",
        metric: "20",
        cost: ["psychic"],
        description: "Decodes scanned PDF & DOCX pages cleanly via Inngest OCR.",
      },
      {
        name: "Hybrid Recall",
        metric: "95",
        cost: ["psychic", "colorless"],
        description: "Fuses Qdrant dense vectors & BM25 to cite the exact page.",
      },
    ],
    flavor:
      "Reads a thousand scanned documents in one gulp and never hallucinates a single citation.",
    weight: 35,
  },
  {
    id: "voltix",
    number: "002/002",
    name: "Voltix",
    stageLabel: "BASIC",
    subtitle: "Factory Spark",
    dexSpec: "NO. 002  Factory Spark  HT: 1'4\"  WT: 13.2 lbs.",
    rarity: "COMMON",
    energyType: "electric",
    hp: "80",
    image: "/images/cards/voltix.jpg",
    accentColor: "#F7C46C",
    weakness: { type: "fire", mult: "×2" },
    resistance: { type: "metal", val: "-20" },
    retreat: 1,
    illustrator: "kev.studio",
    moves: [
      {
        name: "Torque Check",
        metric: "30",
        cost: ["electric"],
        description: "Spots Auto Bellow anomalies early using LSTM Autoencoders.",
      },
      {
        name: "TCP Surge",
        metric: "22×",
        cost: ["electric", "colorless"],
        description: "Streams telemetry from 22 Mitsubishi PLCs & HMIs in real time.",
      },
    ],
    flavor:
      "It stores live telemetry inside its copper coils. Born in Karawang factories, it never drops a packet.",
    weight: 35,
  },
  {
    id: "kevin-sr",
    number: "003/002 ★",
    name: "Kevin · The Architect",
    stageLabel: "TRAINER",
    subtitle: "Supporter",
    dexSpec: "2026 ITS GRADUATE · GPA 3.51 · SPECIAL ILLUSTRATION RARE",
    rarity: "SECRET RARE",
    energyType: "colorless",
    hp: "2026",
    image: "/images/cards/kevin_sr.jpg",
    accentColor: "#CBEF6C",
    weakness: { type: "electric", mult: "×2" },
    resistance: null,
    retreat: 0,
    illustrator: "Kevin Archive",
    moves: [
      {
        name: "Recruiter's Blessing",
        metric: "100%",
        cost: ["colorless"],
        description:
          "Bridges Industrial Automation, Full-Stack Web, AI & Enterprise SDLC into real shipped systems.",
      },
      {
        name: "ITS 2026 Graduate",
        metric: "3.51",
        cost: ["colorless"],
        description:
          "Diploma 4 Automation Electrical Engineering · Pull this 30% Secret Rare to unlock the Say-Hi pass!",
      },
    ],
    flavor: "You may play this card anytime to start a great project together.",
    weight: 30, // 30% base rate
  },
];

export const SECRET_RARE_ID = "kevin-sr";
// 30% base drop rate on pulls 1-4, guaranteed pity on the 5th pull/open pack without Secret Rare
export const PITY_THRESHOLD = 4;

/**
 * Weighted gacha roll: 30% Secret Rare on pulls 1-4, 70% split across 2 Common cards (35% each),
 * with soft duplicate reduction on consecutive commons and guaranteed pity on pull #5.
 */
export function rollPokedexCard(
  pullsSinceSecret: number,
  lastCardId: string | null
): PokedexCard {
  const secretCard = POKEDEX_CARDS.find((c) => c.id === SECRET_RARE_ID)!;

  if (pullsSinceSecret >= PITY_THRESHOLD) {
    return secretCard;
  }

  // Exact 5.0% (< 6%) check for Secret Rare first so dupe-damping on Commons NEVER inflates SR odds!
  if (Math.random() < secretCard.weight / 100) {
    return secretCard;
  }

  // Roll among the 5 Common cards with soft back-to-back duplicate reduction
  const commons = POKEDEX_CARDS.filter((c) => c.id !== SECRET_RARE_ID);
  const weightedCommons = commons.map((card) => ({
    card,
    w: card.id === lastCardId ? card.weight * 0.45 : card.weight,
  }));

  const total = weightedCommons.reduce((acc, item) => acc + item.w, 0);
  let roll = Math.random() * total;
  for (const item of weightedCommons) {
    roll -= item.w;
    if (roll <= 0) return item.card;
  }
  return commons[0];
}
