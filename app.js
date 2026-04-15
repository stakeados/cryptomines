/* ═══════════════════════════════════════════════════════════
   CryptoMines Commander Tools — Application Logic
   Calculators, i18n, animations
   ═══════════════════════════════════════════════════════════ */

// ─── State ───
let currentLang = CONFIG.DEFAULT_LANG;
let selectedZone = "odrocury";
let selectedBlueprint = "standard";
let workers = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
let ships = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 };

// ═══════════════════════════════════════════════════
//  i18n — Translations
// ═══════════════════════════════════════════════════
const TRANSLATIONS = {
  // Nav
  nav_fleet: { en: "Fleet Builder", es: "Constructor de Flota" },
  nav_expedition: { en: "Expeditions", es: "Expediciones" },
  nav_warp: { en: "Warp Drive", es: "Warp Drive" },
  nav_dice: { en: "Dice", es: "Dados" },
  nav_roi: { en: "ROI", es: "ROI" },
  nav_cta: { en: "🚀 Play Now", es: "🚀 Jugar Ahora" },

  // Hero
  hero_title1: { en: "CryptoMines: Relive", es: "CryptoMines: Relive" },
  hero_title2: { en: "Commander Tools", es: "Herramientas del Comandante" },
  hero_subtitle: {
    en: "Build smarter fleets. Calculate risks. Deploy with confidence.\nFree tools for every Commander in the frontier.",
    es: "Construye flotas más inteligentes. Calcula riesgos. Despliega con confianza.\nHerramientas gratuitas para todo Comandante en la frontera.",
  },
  hero_cta: {
    en: "🚀 Join My Fleet — Start with Bonus",
    es: "🚀 Únete a Mi Flota — Empieza con Bonus",
  },
  hero_cta2: { en: "⚙️ Use the Tools", es: "⚙️ Usar las Herramientas" },
  hero_stat1: { en: "Expedition Zones", es: "Zonas de Expedición" },
  hero_stat2: { en: "Max Multiplier", es: "Multiplicador Máx." },
  hero_stat3: { en: "Real Extraction", es: "Extracción Real" },
  hero_stat4: { en: "L2 Network", es: "Red L2" },

  // Referral Banner
  banner_title: {
    en: "🛡️ Join through my link and get Welcome Rewards",
    es: "🛡️ Únete por mi link y recibe Welcome Rewards",
  },
  banner_desc: {
    en: "Join with my link and Pancho's Salvage system guarantees a 1.5% return on every expedition while you learn. A solid floor under your feet.",
    es: "Únete con mi link y el sistema Salvage te garantiza un 1.5% de retorno en cada expedición mientras aprendes. Un suelo firme para empezar.",
  },
  banner_cta: {
    en: "Join My Crew →",
    es: "Únete a Mi Tripulación →",
  },

  // Fleet Builder
  fleet_title: {
    en: "Fleet Builder Calculator",
    es: "Calculadora de Flotas",
  },
  fleet_desc: {
    en: "Configure your fleet composition and see the total Mining Power, crew count, and estimated performance per zone.",
    es: "Configura la composición de tu flota y mira el Mining Power total, tripulación y rendimiento estimado por zona.",
  },
  fleet_ships_title: { en: "🚀 Ships (max 10)", es: "🚀 Naves (máx 10)" },
  fleet_cap_1: { en: "1 worker", es: "1 worker" },
  fleet_cap_2: { en: "2 workers", es: "2 workers" },
  fleet_cap_3: { en: "3 workers", es: "3 workers" },
  fleet_cap_4: { en: "4 workers", es: "4 workers" },
  fleet_cap_5: { en: "5 workers", es: "5 workers" },
  fleet_ships_used: { en: "Ships used:", es: "Naves usadas:" },
  fleet_workers_title: {
    en: "👷 Worker Configuration",
    es: "👷 Configuración de Workers",
  },
  fleet_workers_hint: {
    en: "Select your workers' Blueprint tier and star distribution. Each combination has a unique MP range from the docs.",
    es: "Selecciona el tier del Blueprint y la distribución de estrellas. Cada combinación tiene un rango de MP único según la documentación.",
  },
  fleet_total_seats: { en: "Total Seats", es: "Asientos Totales" },
  fleet_workers_assigned: { en: "Workers Assigned", es: "Workers Asignados" },
  fleet_seats_left: { en: "Seats Left", es: "Asientos Libres" },
  fleet_fill_random: { en: "🎲 Fill by Probability", es: "🎲 Llenar por Probabilidad" },
  fleet_results_title: { en: "📊 Fleet Analysis", es: "📊 Análisis de Flota" },
  fleet_total_mp: { en: "Estimated Mining Power", es: "Mining Power Estimado" },
  fleet_crew_count: { en: "Crew Count", es: "Tripulación" },
  fleet_min_mp: { en: "Min MP", es: "MP Mínimo" },
  fleet_max_mp: { en: "Max MP", es: "MP Máximo" },
  fleet_mint_cost: { en: "Mint Cost", es: "Coste de Mint" },
  fleet_blueprint: { en: "Blueprint Tier", es: "Tier de Blueprint" },
  fleet_ships_count: { en: "Ships", es: "Naves" },
  fleet_zone_fit: { en: "Zone Compatibility", es: "Compatibilidad por Zona" },

  // Expedition
  exp_title: { en: "Expedition Simulator", es: "Simulador de Expediciones" },
  exp_desc: {
    en: "Select a zone, set your Cargo commitment, and see the risk/reward breakdown before you deploy.",
    es: "Selecciona una zona, establece tu Cargo y mira el desglose riesgo/recompensa antes de desplegar.",
  },
  exp_zone_title: { en: "Select Zone", es: "Seleccionar Zona" },
  exp_cargo_label: { en: "Cargo to Deploy", es: "Cargo a Desplegar" },
  exp_results_title: {
    en: "📈 Simulation Results",
    es: "📈 Resultados de Simulación",
  },
  exp_success_rate: { en: "Success Rate", es: "Tasa de Éxito" },
  exp_max_return: { en: "Max Return", es: "Retorno Máx." },
  exp_avg_return: { en: "Avg Return (success)", es: "Retorno Prom. (éxito)" },
  exp_ev: { en: "Expected Value", es: "Valor Esperado" },
  exp_loss_risk: { en: "Loss if Failed", es: "Pérdida si Falla" },
  exp_drops: { en: "Expected Drops", es: "Drops Esperados" },
  exp_scenarios_title: {
    en: "Scenarios (10 runs)",
    es: "Escenarios (10 runs)",
  },
  exp_best: { en: "🟢 Best Case", es: "🟢 Mejor Caso" },
  exp_likely: { en: "🟡 Most Likely", es: "🟡 Más Probable" },
  exp_worst: { en: "🔴 Worst Case", es: "🔴 Peor Caso" },

  // Warp Drive
  warp_title: { en: "Warp Drive Calculator", es: "Calculadora Warp Drive" },
  warp_desc: {
    en: "Set your target multiplier and see the probability of extracting before the field collapses.",
    es: "Establece tu multiplicador objetivo y mira la probabilidad de extraer antes de que el campo colapse.",
  },
  warp_settings: { en: "Launch Controls", es: "Controles de Lanzamiento" },
  warp_cargo: { en: "Cargo Amount", es: "Cantidad de Cargo" },
  warp_target: { en: "Target Multiplier", es: "Multiplicador Objetivo" },
  warp_results: { en: "Analysis", es: "Análisis" },
  warp_survive: {
    en: "Survive Probability",
    es: "Probabilidad de Sobrevivir",
  },
  warp_payout: { en: "If You Extract", es: "Si Extraes" },
  warp_ev_label: { en: "Expected Value", es: "Valor Esperado" },
  warp_edge: { en: "House Edge", es: "Ventaja de la Casa" },
  warp_you: { en: "YOU", es: "TÚ" },
  warp_crash: { en: "CRASH", es: "CRASH" },
  warp_note: {
    en: "💡 Lower multipliers = higher survival chance but lower payout. The house always has a small edge (~3%).",
    es: "💡 Menor multiplicador = más probabilidad de sobrevivir pero menor pago. La casa siempre tiene una pequeña ventaja (~3%).",
  },

  // Wicks Dice
  dice_title: {
    en: "Wick's Dice Calculator",
    es: "Calculadora de Dados de Wick",
  },
  dice_desc: {
    en: "Calibrate your risk. Slide the target to see win chance vs payout in real time.",
    es: "Calibra tu riesgo. Mueve el slider para ver probabilidad de ganar vs pago en tiempo real.",
  },
  dice_settings: { en: "Challenge Setup", es: "Configurar Desafío" },
  dice_cargo: { en: "Cargo Amount", es: "Cantidad de Cargo" },
  dice_target: { en: "Roll Under Target", es: "Objetivo Roll Under" },
  dice_results: { en: "Odds Breakdown", es: "Desglose de Probabilidades" },
  dice_winchance: { en: "Win Chance", es: "Prob. de Ganar" },
  dice_multiplier: { en: "Multiplier", es: "Multiplicador" },
  dice_if_win: { en: "If You Win", es: "Si Ganas" },
  dice_if_lose: { en: "If Wick Wins", es: "Si Wick Gana" },
  dice_ev: { en: "Expected Value", es: "Valor Esperado" },
  dice_win_label: { en: "WIN", es: "GANAR" },
  dice_lose_label: { en: "WICK", es: "WICK" },
  dice_note: {
    en: "💡 Wider win zone = win more often, smaller payouts. Narrow win zone = big payouts, rare wins. Wick always takes ~2%.",
    es: "💡 Zona de victoria amplia = ganas más seguido, pagos menores. Zona estrecha = pagos grandes, victorias raras. Wick siempre se lleva ~2%.",
  },

  // ROI
  roi_title: { en: "ROI Simulator", es: "Simulador de ROI" },
  roi_desc: {
    en: "Deterministic projection of your returns. Adjust your inputs to see exact outcomes based on official maximum multipliers and estimated win rates.",
    es: "Proyección determinista de tus retornos. Ajusta tus valores para ver resultados exactos basados en multiplicadores máximos oficiales y tasas de ganancia estimadas.",
  },
  roi_inputs_title: { en: "Your Strategy", es: "Tu Estrategia" },
  roi_zone: { en: "Target Zone", es: "Zona Objetivo" },
  roi_runs: { en: "Expeditions per Day", es: "Expediciones por Día" },
  roi_cargo_pct_label: { en: "CARGO committed per Run (%)", es: "CARGO comprometido por Run (%)" },
  
  roi_stat_max_mult: { en: "Max multiplier", es: "Multiplicador máx" },
  roi_stat_success: { en: "Est. success rate", es: "Tasa de éxito est." },
  roi_stat_breakeven: { en: "Break-even mult.", es: "Mult. Break-even" },

  roi_proj_title: { en: "30-Day Projection", es: "Proyección a 30 Días" },
  roi_proj_sub: { en: "Assuming all wins land at each multiplier tier:", es: "Asumiendo que todas las victorias caigan en cada tier de multiplicador:" },
  roi_scen_header: { en: "Scenario", es: "Escenario" },
  roi_win_rate_header: { en: "Win rate", es: "Tasa de éxito" },
  roi_avg_mult_header: { en: "Avg mult on wins", es: "Mult prom en wins" },
  roi_30d_res_header: { en: "30d result", es: "Resultado 30d" },
  
  roi_scen_worst: { en: "🔴 Worst", es: "🔴 Peor" },
  roi_scen_cons: { en: "🟠 Conservative", es: "🟠 Conservador" },
  roi_scen_opt: { en: "🟡 Optimistic", es: "🟡 Optimista" },
  roi_scen_max: { en: "⭐ Jackpot", es: "⭐ Jackpot" },

  roi_runs_30d: { en: "Total Runs (30d)", es: "Runs Totales (30d)" },
  roi_cargo_run: { en: "CARGO per run", es: "CARGO por run" },
  roi_cargo_risk: { en: "Total CARGO at risk", es: "CARGO Total en riesgo" },

  // Fleet Reference
  ref_title: { en: "Fleet Reference Guide", es: "Guía de Referencia de Flota" },
  ref_desc: {
    en: "Essentials for new Commanders. Learn what you need to build a fleet, directly from the official docs.",
    es: "Lo esencial para nuevos Comandantes. Aprende qué necesitas para armar una flota, directo de los docs oficiales."
  },
  ref_minting_title: { en: "Minting Blueprints", es: "Crafteo de Blueprints" },
  ref_minting_desc: {
    en: "Minting creates random 1★ to 5★ Workers or Ships. Higher blueprints cost more CARGO but guarantee higher Mining Power (MP) brackets.",
    es: "Mintear crea Workers o Naves al azar de 1★ a 5★. Mejores blueprints cuestan más CARGO pero garantizan rangos de Mining Power (MP) superiores."
  },
  ref_workers_title: { en: "👷 Workers", es: "👷 Trabajadores" },
  ref_workers_desc: {
    en: "Workers provide Mining Power (MP). A fleet's total MP determines your extraction capability. Minting rolls a star rating (luck-based) affecting MP.",
    es: "Los Workers proveen Mining Power (MP). El MP total de la flota determina tu capacidad de extracción. Al mintear se tira una rareza (por suerte) que afecta el MP."
  },
  ref_ships_title: { en: "🚀 Spaceships", es: "🚀 Naves Espaciales" },
  ref_ships_desc: {
    en: "Ships set your Crew Capacity. You can have max 10 Ships per fleet. Better rarity ships hold more workers per slot.",
    es: "Las naves definen tu Capacidad de Tripulación. Puedes tener máximo 10 Naves por flota. Naves de mayor rareza pueden llevar más workers."
  },
  ref_fuel_title: { en: "⛽ Fleet Fuel", es: "⛽ Combustible de Flota" },
  ref_fuel_desc: {
    en: "Fuel is operational energy. A brand-new fleet starts at 100%. Every expedition burns fuel. When your fleet gets low, you must refuel using CARGO.",
    es: "El fuel es tu energía operativa. Una flota nueva empieza al 100%. Cada expedición quema fuel. Cuando tu nivel baje, debes recargar pagando en CARGO."
  },

  // Marketplace
  market_title: { en: "Marketplace Tracker", es: "Rastreador del Marketplace" },
  market_desc: {
    en: "Monitor fleet asset prices, trends, and deals in real time. Coming soon — structure ready for live data integration.",
    es: "Monitorea precios, tendencias y ofertas de activos de flota en tiempo real. Próximamente — estructura lista para datos en vivo.",
  },
  market_coming_title: {
    en: "Scanning the Market...",
    es: "Escaneando el Mercado...",
  },
  market_coming_desc: {
    en: "The Marketplace Tracker will connect to live game data as soon as the economy stabilizes. Features planned:",
    es: "El Rastreador del Marketplace se conectará a datos del juego en vivo cuando la economía se estabilice. Funciones planeadas:",
  },
  market_feat1: {
    en: "Price tracking for Workers, Ships & Fleets",
    es: "Seguimiento de precios de Workers, Naves y Flotas",
  },
  market_feat2: {
    en: "Price history & trend analysis",
    es: "Historial de precios y análisis de tendencias",
  },
  market_feat3: {
    en: "Deal alerts for undervalued assets",
    es: "Alertas de ofertas para activos infravalorados",
  },
  market_feat4: {
    en: "MP-per-USDC efficiency ranking",
    es: "Ranking de eficiencia MP-por-USDC",
  },
  market_cta: {
    en: "Start Playing — Be Ready When It Drops",
    es: "Empieza a Jugar — Estate Listo Cuando Lance",
  },

  // How to Start
  how_title: {
    en: "How to Start in 5 Minutes",
    es: "Cómo Empezar en 5 Minutos",
  },
  how_step1_title: { en: "Connect Wallet", es: "Conectar Wallet" },
  how_step1_desc: {
    en: "Connect your wallet on Base network. Make sure you have USDC ready.",
    es: "Conecta tu wallet en la red Base. Asegúrate de tener USDC listo.",
  },
  how_step2_title: { en: "Deposit USDC", es: "Depositar USDC" },
  how_step2_desc: {
    en: "Deposit USDC to fund your operations. This is your bridge into the game economy.",
    es: "Deposita USDC para financiar tus operaciones. Este es tu puente a la economía del juego.",
  },
  how_step3_title: { en: "Get Cargo", es: "Obtener Cargo" },
  how_step3_desc: {
    en: "Exchange USDC for Cargo at the Black Market. Cargo powers everything inside the game.",
    es: "Intercambia USDC por Cargo en el Black Market. Cargo alimenta todo dentro del juego.",
  },
  how_step4_title: { en: "Build Your Fleet", es: "Construir tu Flota" },
  how_step4_desc: {
    en: "Get Workers and Ships from the Marketplace. Assemble them in the Hangar. Name your fleet.",
    es: "Consigue Workers y Naves del Marketplace. Ensámblalos en el Hangar. Nombra tu flota.",
  },
  how_step5_title: { en: "Deploy & Extract", es: "Desplegar y Extraer" },
  how_step5_desc: {
    en: "Pick your zone. Commit Cargo. Send your crew. Extract items and convert to Cargo. Repeat or cash out.",
    es: "Elige tu zona. Compromete Cargo. Envía tu tripulación. Extrae items y convierte a Cargo. Repite o retira.",
  },
  how_step_cta_title: {
    en: "Ready, Commander?",
    es: "¿Listo, Comandante?",
  },
  how_step_cta_desc: {
    en: "Join through my link to activate your Welcome Rewards — a guaranteed 1.5% Salvage return on your early expeditions.",
    es: "Únete con mi link para activar tus Welcome Rewards: un 1.5% de Salvage garantizado en tus primeras expediciones.",
  },
  how_step_cta_btn: {
    en: "Join My Fleet →",
    es: "Únete a Mi Flota →",
  },

  // Footer
  footer_tagline: {
    en: "Built by a veteran Commander. For the community.",
    es: "Hecho por un Comandante veterano. Para la comunidad.",
  },
  footer_resources: { en: "Resources", es: "Recursos" },
  footer_docs: { en: "Official Docs", es: "Documentación Oficial" },
  footer_veterans: { en: "Veterans Link", es: "Link de Veteranos" },
  footer_play: { en: "Play CryptoMines", es: "Jugar CryptoMines" },
  footer_join: { en: "Join the Crew", es: "Únete a la Tripulación" },
  footer_join_desc: {
    en: "Use my referral link for Welcome Rewards (Salvage) on your first expeditions.",
    es: "Usa mi link de referido para Welcome Rewards (Salvage) en tus primeras expediciones.",
  },
  footer_join_btn: {
    en: "🚀 Join with Bonus",
    es: "🚀 Únete con Bonus",
  },
  footer_disclaimer: {
    en: "Community tool — not affiliated with Vortrius. Use tools as estimates only. NFA/DYOR.",
    es: "Herramienta comunitaria — no afiliada a Vortrius. Usa las herramientas como estimaciones. NFA/DYOR.",
  },
  float_cta: { en: "Play Now", es: "Jugar" },
};

// ═══════════════════════════════════════════════════
//  INITIALIZATION
// ═══════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  setLanguage(currentLang);
  updateFleet();
  updateExpedition();
  updateWarp();
  updateDice();
  updateROI();
  initScrollEffects();
});

// ─── Set links from config ───
function initLinks() {
  const docsLink = document.getElementById("footer-docs-link");
  const vetsLink = document.getElementById("footer-vets-link");
  const gameLink = document.getElementById("footer-game-link");
  if (docsLink) docsLink.href = CONFIG.DOCS_URL;
  if (vetsLink) vetsLink.href = CONFIG.VETERANS_URL;
  if (gameLink) gameLink.href = CONFIG.REFERRAL_LINK;
}

function openReferral() {
  window.open(CONFIG.REFERRAL_LINK, "_blank");
}

// ═══════════════════════════════════════════════════
//  i18n ENGINE
// ═══════════════════════════════════════════════════
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("data-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[key] && TRANSLATIONS[key][lang]) {
      el.textContent = TRANSLATIONS[key][lang];
    }
  });

  // Update lang toggle button
  const btn = document.getElementById("lang-toggle");
  if (btn) {
    const flag = btn.querySelector(".lang-flag");
    const label = btn.querySelector(".lang-label");
    if (lang === "en") {
      flag.textContent = "🇪🇸";
      label.textContent = "ES";
    } else {
      flag.textContent = "🇬🇧";
      label.textContent = "EN";
    }
  }
}

function toggleLanguage() {
  setLanguage(currentLang === "en" ? "es" : "en");
}

// ═══════════════════════════════════════════════════
//  STARFIELD
// ═══════════════════════════════════════════════════
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const stars = [];
  const count = Math.min(200, Math.floor((window.innerWidth * window.innerHeight) / 8000));

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s) => {
      s.pulse += 0.01;
      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
      const o = s.opacity * (0.6 + 0.4 * Math.sin(s.pulse));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 220, 255, ${o})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ═══════════════════════════════════════════════════
//  SCROLL EFFECTS
// ═══════════════════════════════════════════════════
function initScrollEffects() {
  const inputCommon = document.getElementById("ship-common");
  if (inputCommon) {
    document.querySelectorAll('input[type="number"], input[type="range"]')
      .forEach(input => {
        input.addEventListener("input", () => {
          if (input.id && input.id.startsWith("roi")) updateROI();
          if (input.id && input.id.startsWith("warp")) updateWarp();
          if (input.id && input.id.startsWith("dice")) updateDice();
        });
      });
  }

  const floatingCta = document.getElementById("floating-cta");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      floatingCta.classList.add("visible");
    } else {
      floatingCta.classList.remove("visible");
    }
  });
}

function toggleMobileNav() {
  document.getElementById("main-nav").classList.toggle("mobile-open");
}

// ═══════════════════════════════════════════════════
//  FLEET BUILDER
// ═══════════════════════════════════════════════════
function getTotalShips() {
  return Object.values(ships).reduce((a, b) => a + b, 0);
}

function getTotalSeats() {
  let totalSeats = 0;
  Object.keys(ships).forEach((r) => {
    totalSeats += ships[r] * CONFIG.SHIP_CAPACITY[r];
  });
  return totalSeats;
}

function getTotalWorkers() {
  return Object.values(workers).reduce((a, b) => a + b, 0);
}

function adjustShip(rarity, delta) {
  const total = getTotalShips();
  const newVal = ships[rarity] + delta;
  if (newVal < 0) return;
  if (delta > 0 && total >= CONFIG.MAX_SHIPS_PER_FLEET) return;
  ships[rarity] = newVal;
  document.getElementById(`ship-${rarity}`).value = newVal;
  
  // if seats went down, and workers > seats, we might need to clamp, but let's just let it be invalid or clamp here
  if (getTotalWorkers() > getTotalSeats()) {
     // auto remove some lowest star workers
     let overLimit = getTotalWorkers() - getTotalSeats();
     for (let s = 1; s <= 5 && overLimit > 0; s++) {
        if (workers[s] > 0) {
           const removeCount = Math.min(workers[s], overLimit);
           workers[s] -= removeCount;
           overLimit -= removeCount;
           document.getElementById(`worker-star-${s}`).value = workers[s];
        }
     }
  }
  
  updateFleet();
}

function setBlueprintTier(tier) {
  selectedBlueprint = tier;
  document.querySelectorAll(".bp-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.bp === tier);
  });
  
  // Update UI hints based on new blueprint tier
  const bpData = CONFIG.BLUEPRINTS[tier];
  for (let s = 1; s <= 5; s++) {
    const hint = document.getElementById(`mp-hint-${s}`);
    if (hint) {
      hint.textContent = `${bpData.mp[s].min}–${bpData.mp[s].max} MP`;
    }
  }
  updateFleet();
}

function adjustWorkerStar(stars, delta) {
  const totalSeats = getTotalSeats();
  const currentWorkers = getTotalWorkers();
  const newVal = workers[stars] + delta;
  
  if (newVal < 0) return;
  if (delta > 0 && currentWorkers >= totalSeats) return; // Cannot exceed seats
  
  workers[stars] = newVal;
  document.getElementById(`worker-star-${stars}`).value = newVal;
  updateFleet();
}

function fillRandomWorkers() {
  const totalSeats = getTotalSeats();
  if (totalSeats === 0) return; // Need ships first
  
  // Reset current workers
  workers = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  
  let seatsLeft = totalSeats;
  
  // Fill deterministically based on percentages to get exact expected average
  for (let s = 5; s >= 1; s--) {
    let count = Math.floor(totalSeats * CONFIG.STAR_CHANCE[s]);
    if (s === 1) { // Put all remaining into 1 star to ensure we fill all seats
       workers[s] = seatsLeft;
       document.getElementById(`worker-star-${s}`).value = workers[s];
       seatsLeft = 0;
    } else {
       workers[s] = count;
       document.getElementById(`worker-star-${s}`).value = workers[s];
       seatsLeft -= count;
    }
  }
  
  updateFleet();
}

function updateFleet() {
  const totalShips = getTotalShips();
  document.getElementById("ships-used").textContent = totalShips;

  // Total seats
  const totalSeats = getTotalSeats();
  document.getElementById("total-seats").textContent = totalSeats;

  // Workers assigned
  const totalWorkersAssigned = getTotalWorkers();
  document.getElementById("workers-assigned").textContent = totalWorkersAssigned;
  document.getElementById("seats-left").textContent = totalSeats - totalWorkersAssigned;

  // Calculate MP
  let minMp = 0;
  let maxMp = 0;
  let avgMp = 0;
  const bpData = CONFIG.BLUEPRINTS[selectedBlueprint];

  Object.keys(workers).forEach(star => {
    const count = workers[star];
    if (count > 0) {
      minMp += count * bpData.mp[star].min;
      maxMp += count * bpData.mp[star].max;
      avgMp += count * ((bpData.mp[star].min + bpData.mp[star].max) / 2);
    }
  });

  document.getElementById("fleet-min-mp").textContent = minMp.toLocaleString();
  document.getElementById("fleet-max-mp").textContent = maxMp.toLocaleString();

  // Results display
  const avgStr = avgMp.toLocaleString();
  document.getElementById("total-mp").textContent = avgStr + " MP";
  document.getElementById("total-mp-range").textContent = totalWorkersAssigned > 0 ? `(${minMp.toLocaleString()} - ${maxMp.toLocaleString()})` : '';

  // Crew Count
  document.getElementById("crew-count").textContent = totalWorkersAssigned;

  // Mint Cost
  const mintCost = totalWorkersAssigned * bpData.cost;
  const usdCost = mintCost * CONFIG.CARGO_USDC_RATE;
  const mintCostEl = document.getElementById("fleet-mint-cost");
  if(mintCostEl) {
    mintCostEl.innerHTML = `${mintCost.toLocaleString()} <small>CARGO</small> <span style="font-size:0.75rem; color:var(--text-secondary); margin-left:4px;">(~$${usdCost.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})})</span>`;
  }

  // Blueprint Tier and Ships
  const blueprintEl = document.getElementById("fleet-blueprint-name");
  if(blueprintEl) blueprintEl.textContent = bpData.name;
  
  const shipsEl = document.getElementById("fleet-ships-count");
  if(shipsEl) shipsEl.textContent = totalShips;

  // Zone compatibility bars using average MP
  renderZoneBars(avgMp);
}

function renderZoneBars(totalMP) {
  const container = document.getElementById("zone-bars");
  container.innerHTML = "";

  const zones = CONFIG.ZONES;
  const thresholds = {
    odrocury: 100,
    roqd_mar: 500,
    gagua07: 2000,
    sector_g: 5000,
  };

  Object.keys(zones).forEach((key) => {
    const zone = zones[key];
    const threshold = thresholds[key];
    const pct = Math.min(100, (totalMP / threshold) * 100);
    const name =
      currentLang === "es"
        ? zone.name_es
        : zone.name_en;

    const row = document.createElement("div");
    row.className = "zone-bar-row";
    row.innerHTML = `
      <span class="zone-bar-label">${name}</span>
      <div class="zone-bar-track">
        <div class="zone-bar-fill" style="width:${pct}%; background:${zone.color}"></div>
      </div>
      <span class="zone-bar-value">${Math.round(pct)}%</span>
    `;
    container.appendChild(row);
  });
}

// ═══════════════════════════════════════════════════
//  EXPEDITION SIMULATOR
// ═══════════════════════════════════════════════════
function selectZone(zoneKey) {
  selectedZone = zoneKey;
  document.querySelectorAll(".zone-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.zone === zoneKey);
  });
  updateExpedition();
}

function updateExpedition() {
  const zone = CONFIG.ZONES[selectedZone];
  const cargo = parseFloat(document.getElementById("exp-cargo").value) || 100;

  const successRate = zone.successRate;
  const maxReturn = cargo * zone.maxMultiplier;
  const avgReturnOnSuccess = cargo * zone.avgMultiplier;
  const ev =
    successRate * (avgReturnOnSuccess - cargo) + (1 - successRate) * -cargo;

  document.getElementById("exp-success").textContent =
    Math.round(successRate * 100) + "%";
  document.getElementById("exp-max-return").textContent =
    maxReturn.toLocaleString();
  document.getElementById("exp-avg-return").textContent =
    avgReturnOnSuccess.toLocaleString();

  const evStr = ev >= 0 ? "+" + ev.toFixed(0) : ev.toFixed(0);
  const evEl = document.getElementById("exp-ev");
  evEl.textContent = evStr;
  evEl.className =
    "exp-result-value " + (ev >= 0 ? "neon-text" : "color-red");

  document.getElementById("exp-loss").textContent = "-" + cargo.toLocaleString();
  document.getElementById("exp-drops").textContent = zone.drops.join(", ");

  // Risk gauge
  const riskPct = (1 - successRate) * 100;
  document.getElementById("risk-fill").style.width = riskPct + "%";
  const riskLabels = {
    en: ["Low Risk", "Medium Risk", "High Risk", "Extreme Risk"],
    es: ["Riesgo Bajo", "Riesgo Medio", "Riesgo Alto", "Riesgo Extremo"],
  };
  const riskIdx =
    riskPct < 25 ? 0 : riskPct < 50 ? 1 : riskPct < 75 ? 2 : 3;
  document.getElementById("risk-label").textContent =
    riskLabels[currentLang][riskIdx];

  // Scenarios (10 runs)
  const best10 = 10 * maxReturn - 10 * cargo;
  const likely10 = 10 * ev;
  const worst10 = -10 * cargo;

  document.getElementById("exp-best10").textContent =
    "+" + best10.toLocaleString();
  document.getElementById("exp-likely10").textContent =
    (likely10 >= 0 ? "+" : "") + likely10.toFixed(0);
  document.getElementById("exp-worst10").textContent =
    worst10.toLocaleString();
}

// Listen to cargo input
document.addEventListener("DOMContentLoaded", () => {
  const expCargo = document.getElementById("exp-cargo");
  if (expCargo) expCargo.addEventListener("input", updateExpedition);
});

// ═══════════════════════════════════════════════════
//  WARP DRIVE CALCULATOR
// ═══════════════════════════════════════════════════
function updateWarp() {
  const cargo = parseFloat(document.getElementById("warp-cargo").value) || 50;
  const target =
    parseFloat(document.getElementById("warp-target").value) || 2.0;

  document.getElementById("warp-target-display").textContent =
    target.toFixed(1) + "x";

  // Crash game probability: P(survive to X) ≈ (1 - house_edge) / X
  const houseEdge = CONFIG.WARP_HOUSE_EDGE;
  const surviveProb = Math.min(0.99, (1 - houseEdge) / target);
  const payout = cargo * target;
  const ev = surviveProb * (payout - cargo) + (1 - surviveProb) * -cargo;

  document.getElementById("warp-survive").textContent =
    (surviveProb * 100).toFixed(1) + "%";
  document.getElementById("warp-payout").textContent =
    payout.toFixed(0) + " CARGO";

  const evEl = document.getElementById("warp-ev");
  evEl.textContent =
    (ev >= 0 ? "+" : "") + ev.toFixed(1) + " CARGO";
  evEl.className = ev >= 0 ? "result-value neon-text" : "result-value color-red";

  document.getElementById("warp-edge").textContent =
    "~" + (houseEdge * 100).toFixed(0) + "%";

  // Visual bar
  document.getElementById("warp-win-zone").style.width =
    (surviveProb * 100).toFixed(1) + "%";
}

// ═══════════════════════════════════════════════════
//  WICKS DICE CALCULATOR
// ═══════════════════════════════════════════════════
function updateDice() {
  const cargo = parseFloat(document.getElementById("dice-cargo").value) || 50;
  const target = parseInt(document.getElementById("dice-target").value) || 50;

  document.getElementById("dice-target-display").textContent = target;

  const winChance = target / 100;
  const houseEdge = CONFIG.DICE_HOUSE_EDGE;
  const multiplier = (1 - houseEdge) / winChance;
  const profit = cargo * (multiplier - 1);
  const ev = winChance * profit + (1 - winChance) * -cargo;

  document.getElementById("dice-winchance").textContent =
    (winChance * 100).toFixed(0) + "%";
  document.getElementById("dice-multiplier").textContent =
    multiplier.toFixed(2) + "x";
  document.getElementById("dice-if-win").textContent =
    "+" + profit.toFixed(1);
  document.getElementById("dice-if-lose").textContent =
    "-" + cargo.toFixed(1);

  const evEl = document.getElementById("dice-ev");
  evEl.textContent = (ev >= 0 ? "+" : "") + ev.toFixed(1);
  evEl.className = ev >= 0 ? "result-value neon-text" : "result-value color-red";

  // Visual
  document.getElementById("dice-win-zone").style.width = winChance * 100 + "%";
}

// ═══════════════════════════════════════════════════
//  ROI CALCULATOR
// ═══════════════════════════════════════════════════
function updateROI() {
  const investment = parseFloat(document.getElementById("roi-investment").value) || 500;
  const zoneKey   = document.getElementById("roi-zone").value;
  const runsPerDay = parseInt(document.getElementById("roi-runs").value) || 5;
  const pctPerRun  = parseInt(document.getElementById("roi-pct").value) || 10;

  document.getElementById("roi-runs-display").textContent = runsPerDay;
  document.getElementById("roi-pct-display").textContent  = pctPerRun + "%";

  const zone       = CONFIG.ZONES[zoneKey];
  const totalRuns  = runsPerDay * 30;
  const cargoPerRun = investment * (pctPerRun / 100); // USDC
  const totalCargo  = cargoPerRun * totalRuns;

  // ── Update zone info panel ───────────────────────────────
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl("roi-max-mult",    zone.maxMultiplier + "x");
  setEl("roi-success-rate", (zone.successRate * 100).toFixed(0) + "%");

  // Break-even multiplier: the min mult on winning runs so that
  // (successRate × wins × (mult-1) × bet) = (failRate × losses × bet)
  // → mult = (failRate / successRate) + 1
  const beqMult = ((1 - zone.successRate) / zone.successRate + 1).toFixed(2);
  setEl("roi-breakeven-mult", beqMult + "x");

  setEl("roi-total-runs",  totalRuns);
  setEl("roi-cargo-per-run", cargoPerRun.toLocaleString(undefined, {maximumFractionDigits:2}) + " USDC");
  setEl("roi-total-cargo",   totalCargo.toLocaleString(undefined, {maximumFractionDigits:0}) + " USDC");

  // ── Success rate display per row (all use zone.successRate) ──
  const srPct = (zone.successRate * 100).toFixed(0) + "%";
  ["roi-sr-1","roi-sr-2","roi-sr-3"].forEach(id => setEl(id, srPct));
  setEl("roi-sr-0", "0%");

  // ── 4 deterministic scenarios ───────────────────────────────
  // Each scenario fixes an avg multiplier on wins and uses the
  // official zone successRate. Math is exact — no randomness.
  //
  // wins = totalRuns × successRate
  // losses = totalRuns × (1 - successRate)
  // profit = wins × cargoPerRun × (mult - 1) - losses × cargoPerRun
  // finalBalance = investment + profit
  //
  function calcScenario(avgMult) {
    const wins   = totalRuns * zone.successRate;
    const losses = totalRuns * (1 - zone.successRate);
    const profit = wins * cargoPerRun * (avgMult - 1) - losses * cargoPerRun;
    return investment + profit;
  }

  // Conservative: 20% of max mult (e.g. Odrocury → 1.2x, Sector G → 24x)
  const multCons = Math.max(1.05, zone.maxMultiplier * 0.20);
  // Optimistic:   50% of max mult
  const multOpt  = zone.maxMultiplier * 0.50;
  // Jackpot:      full max mult (best possible on every win)
  const multMax  = zone.maxMultiplier;

  setEl("roi-mult-cons", multCons.toFixed(1) + "x");
  setEl("roi-mult-opt",  multOpt.toFixed(1) + "x");
  setEl("roi-mult-max",  multMax + "x");

  // Worst case: 0 wins — lose cargoPerRun on every single run
  const worst = Math.max(0, investment - totalRuns * cargoPerRun);
  const cons  = calcScenario(multCons);
  const opt   = calcScenario(multOpt);
  const max   = calcScenario(multMax);

  function fmtResult(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    const diff = val - investment;
    const pct  = ((diff / investment) * 100).toFixed(0);
    const sign = diff >= 0 ? "+" : "";
    el.textContent = "$" + Math.round(val).toLocaleString() + " (" + sign + pct + "%)";
    el.style.color = diff >= 0 ? "#22c55e" : "#ef4444";
  }
  fmtResult("roi-result-worst", worst);
  fmtResult("roi-result-cons",  cons);
  fmtResult("roi-result-opt",   opt);
  fmtResult("roi-result-max",   max);

  // Warning note: zone-specific
  const warningEl = document.getElementById("roi-warning");
  if (warningEl) {
    warningEl.innerHTML = `⚠️ Scenarios use <strong>${zone.maxMultiplier}x</strong> official max multiplier from docs. Conservative = ${multCons.toFixed(1)}x avg on wins, Optimistic = ${multOpt.toFixed(1)}x. Success rate (~${srPct}) estimated from zone descriptions — official rates TBC. NFA/DYOR.`;
  }
}


