/**
 * CryptoMines Commander Tools — Configuration
 * =============================================
 * Change your referral link here. Everything else auto-updates.
 * 
 * ALL GAME DATA sourced from official docs:
 * https://docs.cryptomines.app/gameplay/fleet-assembly/
 */
const CONFIG = {
  // ═══════════════════════════════════════════════════════
  //  🔗 YOUR REFERRAL LINK
  // ═══════════════════════════════════════════════════════
  REFERRAL_LINK: "https://cryptomines.app?ref=39f3cdf29cd1",
  REFERRAL_CODE: "39f3cdf29cd1",

  // Game URLs
  GAME_URL: "https://cryptomines.app",
  DOCS_URL: "https://docs.cryptomines.app",
  VETERANS_URL: "https://docs.cryptomines.app/pancho-system/veterans/",

  // Social links (yours)
  TWITTER: "https://twitter.com/YOUR_HANDLE",
  TELEGRAM: "https://t.me/YOUR_CHANNEL",
  DISCORD: "",

  // Default language: 'en' or 'es'
  DEFAULT_LANG: "en",

  // ═══════════════════════════════════════════════════════
  //  ⚙️ GAME CONSTANTS — FROM OFFICIAL DOCS
  // ═══════════════════════════════════════════════════════
  CARGO_USDC_RATE: 0.10, // Fixed peg as per docs: $0.10 per CARGO

  // Ship crew capacity by rarity (docs: Fleet Assembly > Spaceships)
  SHIP_CAPACITY: {
    common: 1,
    uncommon: 2,
    rare: 3,
    epic: 4,
    legendary: 5,
  },

  MAX_SHIPS_PER_FLEET: 10,

  // Star roll probabilities (same across all Blueprint tiers)
  STAR_CHANCE: {
    1: 0.44,
    2: 0.35,
    3: 0.15,
    4: 0.05,
    5: 0.01,
  },

  // ═══════════════════════════════════════════════════════
  //  BLUEPRINT TIERS — REAL MP RANGES FROM DOCS
  //  Source: Fleet Assembly > Minting
  // ═══════════════════════════════════════════════════════
  BLUEPRINTS: {
    standard: {
      name: "Standard",
      cost: 50,
      color: "#88aa88",
      mp: {
        1: { min: 16, max: 18 },
        2: { min: 18, max: 23 },
        3: { min: 29, max: 61 },
        4: { min: 63, max: 147 },
        5: { min: 175, max: 700 },
      },
    },
    advanced: {
      name: "Advanced",
      cost: 200,
      color: "#55aaee",
      mp: {
        1: { min: 66, max: 73 },
        2: { min: 75, max: 92 },
        3: { min: 118, max: 245 },
        4: { min: 252, max: 588 },
        5: { min: 700, max: 2800 },
      },
    },
    prototype: {
      name: "Prototype",
      cost: 500,
      color: "#aa55ee",
      mp: {
        1: { min: 166, max: 183 },
        2: { min: 189, max: 231 },
        3: { min: 295, max: 614 },
        4: { min: 630, max: 1470 },
        5: { min: 1750, max: 7000 },
      },
    },
    quantum: {
      name: "Quantum",
      cost: 1000,
      color: "#ffcc00",
      mp: {
        1: { min: 332, max: 367 },
        2: { min: 378, max: 462 },
        3: { min: 591, max: 1228 },
        4: { min: 1260, max: 2940 },
        5: { min: 3500, max: 14000 },
      },
    },
  },

  // Expedition zones
  // maxMultiplier: OFFICIAL from docs
  // successRate: ESTIMATED from doc language ("almost always", "most don't come back")
  // avgMultiplier: ESTIMATED to reflect slight house edge (~3-8% per run)
  //   Formula: successRate × (avgMult - 1) - (1 - successRate) ≈ -0.03 to -0.08
  ZONES: {
    odrocury: {
      name_en: "Odrocury",
      name_es: "Odrocury",
      zone: "Zone-01",
      difficulty_en: "Easy",
      difficulty_es: "Fácil",
      maxMultiplier: 6,
      avgMultiplier: 1.15,  // EV per run: 0.85×0.15 - 0.15 = -2.25% (small house edge)
      successRate: 0.85,
      color: "#22c55e",
      drops: ["Common"],
    },
    roqd_mar: {
      name_en: "Roq'd Mar",
      name_es: "Roq'd Mar",
      zone: "Zone-02",
      difficulty_en: "Medium",
      difficulty_es: "Media",
      maxMultiplier: 25,
      avgMultiplier: 1.55,  // EV per run: 0.60×0.55 - 0.40 = -7% (higher house edge)
      successRate: 0.6,
      color: "#eab308",
      drops: ["Common", "Uncommon", "Rare"],
    },
    gagua07: {
      name_en: "Gagua 07",
      name_es: "Gagua 07",
      zone: "Zone-03",
      difficulty_en: "Hard",
      difficulty_es: "Difícil",
      maxMultiplier: 60,
      avgMultiplier: 2.6,   // EV per run: 0.35×1.6 - 0.65 = -9% (steep house edge + variance)
      successRate: 0.35,
      color: "#f97316",
      drops: ["Rare", "Epic"],
    },
    sector_g: {
      name_en: "Sector G",
      name_es: "Sector G",
      zone: "Zone-04",
      difficulty_en: "Degen",
      difficulty_es: "Degen",
      maxMultiplier: 120,
      avgMultiplier: 6.5,   // EV per run: 0.15×5.5 - 0.85 = -2.5% (lottery mechanic, high variance)
      successRate: 0.15,
      color: "#ef4444",
      drops: ["Epic", "Legendary"],
    },
  },

  // Marketplace fee
  MARKETPLACE_FEE: 0.1,

  // Warp Drive house edge estimate
  WARP_HOUSE_EDGE: 0.03,

  // Wicks Dice house edge estimate
  DICE_HOUSE_EDGE: 0.02,
};
