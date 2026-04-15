# CryptoMines: Relive — Commander Tools 🚀

A comprehensive, deterministic suite of tools designed for the players of **CryptoMines: Relive**. 

Built to help Commanders make data-driven decisions before the game officially launches, this toolset strictly mirrors the mechanics and mathematical probabilities described in the [official Pancho System and Relief Documentation](https://docs.cryptomines.app).

## 🛠️ Features

- **Fleet Builder Calculator**: Mix and match Workers (1★ to 5★) and Spaceships (Common to Legendary) to estimate your fleet's Mining Power (MP) bracket based on official probabilities.
- **Warp Drive Simulator**: Calculate your exact chance of success and expected payouts when extracting CARGO across the 4 newly calibrated Expedition Zones.
- **Wicks Dice Odds**: A real-time probability graph for the Provably Fair game mode. Understand your Win vs Wick risk ratio and Expected Value.
- **Deterministic ROI Simulator**: Project your exact 30-day returns modeled under 4 distinct, deterministic scenarios (Worst, Conservative, Optimistic, Jackpot).
- **Fleet Reference Guide**: A quick-glance grid with minting costs, spaceship capacities, fuel burn mechanics, and transparent worker drop rates.
- **Bilingual Interface**: Seamless toggling between fully translated **English** and **Spanish** modes without page reloads.

## 🚀 Live Demo & Referral System
This project also functions as a highly optimized landing page to onboard new members to your **Crew Network**. 
By joining through the integrated referral links, new players activate "Welcome Rewards" (Salvage System), securing guaranteed % returns on their early expeditions.

## 🏗️ Architecture & Deployment
The app is entirely vanilla. No frameworks. No build steps. It uses:
- `HTML5` + `CSS3` for a responsive, glowing *glassmorphism* UI.
- `app.js` and `config.js` for lightweight client-side state, translation routing, and simulation logic.

### 🐳 Deploying via Dokploy / Docker
This repository includes a `Dockerfile` and `nginx.conf` designed explicitly for zero-downtime, high-performance static hosting using **Dokploy**.

**Dokploy Deployment Setup:**
1. In your Dokploy dashboard, go to **Applications** > **Create Application**.
2. Source: **Git Repository**.
   - URL: `https://github.com/stakeados/cryptomines.git`
   - Branch: `main` (or `master`)
3. **Build Type**: `Dockerfile`
4. Leave other paths standard (Dokploy will automatically detect the root `Dockerfile`).
5. **Deploy!** 

Under the hood, the Dockerfile builds a lightweight `nginx:alpine` image with strict caching and compression rules configured in `nginx.conf` for maximum Lighthouse scores.

## Disclaimer
*This is an unofficial community tool. All calculations and probabilities are based on the latest available pre-launch documentation. Real in-game results will vary based on RNG and actual economy dynamics.*
