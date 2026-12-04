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
  weight: number; // Out of 100: 19% each Common (95%), 5% Secret Rare (<6%)
}

export const POKEDEX_CARDS: PokedexCard[] = [
  {
    id: "ragmon",
    number: "001/005",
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
    weight: 19,
  },
  {
    id: "voltix",
    number: "002/005",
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
    weight: 19,
  },
  {
    id: "arsy-mk2",
    number: "003/005",
    name: "Arsy-MK2",
    stageLabel: "BASIC",
    subtitle: "Coastal Buoy",
    dexSpec: "NO. 003  Coastal Buoy  HT: 2'2\"  WT: 18.6 lbs.",
    rarity: "COMMON",
    energyType: "water",
    hp: "80",
    image: "/images/cards/arsy.jpg",
    accentColor: "#7CE8FF",
    weakness: { type: "electric", mult: "×2" },
    resistance: null,
    retreat: 1,
    illustrator: "kev.studio",
    moves: [
      {
        name: "Feather Shell",
        metric: "-40%",
        cost: ["water"],
        description: "3D-printed ergonomic controller shaves 40% carry weight.",
      },
      {
        name: "Auto Return",
        metric: "60",
        cost: ["water", "colorless"],
        description: "Locks vision camera onto home base across open sea waves.",
      },
    ],
    flavor:
      "Glides smoothly across Semarang coastal waters, returning safely home on autopilot.",
    weight: 19,
  },
  {
    id: "thermalux",
    number: "004/005",
    name: "Thermalux",
    stageLabel: "BASIC",
    subtitle: "Infrared Owl",
    dexSpec: "NO. 004  Infrared Owl  HT: 1'11\"  WT: 15.0 lbs.",
    rarity: "COMMON",
    energyType: "fire",
    hp: "70",
    image: "/images/cards/thermalux.jpg",
    accentColor: "#F49B8B",
    weakness: { type: "water", mult: "×2" },
    resistance: null,
    retreat: 1,
    illustrator: "kev.studio",
    moves: [
      {
        name: "Zone Glance",
        metric: "20",
        cost: ["fire"],
        description: "Maps real-time room heat zones through thermal vision eyes.",
      },
      {
        name: "Eco Overdrive",
        metric: "-20%",
        cost: ["fire", "colorless"],
        description: "Balances HVAC cooling via SQL API, saving up to 20% energy.",
      },
    ],
    flavor:
      "Perches quietly at dusk, spotting stray warmth across every corner to save energy.",
    weight: 19,
  },
  {
    id: "critipath",
    number: "005/005",
    name: "Critipath",
    stageLabel: "BASIC",
    subtitle: "Release Sentinel",
    dexSpec: "NO. 005  Release Sentinel  HT: 2'6\"  WT: 24.1 lbs.",
    rarity: "COMMON",
    energyType: "metal",
    hp: "90",
    image: "/images/cards/critipath.jpg",
    accentColor: "#D4D4D8",
    weakness: { type: "fire", mult: "×2" },
    resistance: { type: "psychic", val: "-30" },
    retreat: 2,
    illustrator: "kev.studio",
    moves: [
      {
        name: "Zero-Freeze",
        metric: "40",
        cost: ["metal"],
        description: "Validates 239K+ DB migration records & REST/SOA APIs.",
      },
      {
        name: "Critical Rush",
        metric: "-11W",
        cost: ["metal", "colorless"],
        description: "Guides 4 parallel streams & 8,904 test cases to early launch.",
      },
    ],
    flavor:
      "Its crystal hourglass turns complex 241-day enterprise schedules into clockwork.",
    weight: 19,
  },
  {
    id: "kevin-sr",
    number: "006/005 ★",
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
          "Diploma 4 Automation Electrical Engineering · Pull this 5% Secret Rare to unlock the Say-Hi pass!",
      },
    ],
    flavor: "You may play this card anytime to start a great project together.",
    weight: 5, // 5.0% base rate (< 6%)
  },
];

export const SECRET_RARE_ID = "kevin-sr";
// 5% base drop rate (< 6%) with hard pity at 20 pulls (1/20 = 5% < 6%)
export const PITY_THRESHOLD = 19;

/**
 * Weighted gacha roll: 5.0% Secret Rare (< 6%), 95% split across 5 Common cards (19% each),
 * with gentle dupe damping on consecutive commons and hard pity on pull #20.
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
