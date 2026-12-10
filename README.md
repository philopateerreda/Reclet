<div align="center">

<br />

<img src="frontend/public/reclet-logo.png" alt="Reclet Logo" width="112" height="112" />

<h1>Reclet</h1>

<p><strong>AI-Powered Letterboxd Film Curator, Profile Analytics &amp; Taste Compatibility Engine</strong></p>

<p>
  <a href="https://github.com/philopateerreda/Reclet/releases"><img src="https://img.shields.io/badge/Version-v2.0.0-E05A47?style=for-the-badge&labelColor=1C1917" alt="Version v2.0.0" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E6B35A?style=for-the-badge&labelColor=1C1917" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Offline_Mode-Zero_Scraping-5BC489?style=for-the-badge&labelColor=1C1917" alt="Offline Mode Zero Scraping" />
  <img src="https://img.shields.io/badge/Catalog-136K%2B_Titles_(2026)-ABA093?style=for-the-badge&labelColor=1C1917" alt="136K+ Titles" />
</p>

<p>
  <img src="https://img.shields.io/badge/React_18-1C1917?style=flat-square&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-1C1917?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-1C1917?style=flat-square&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Flask-1C1917?style=flat-square&logo=flask&logoColor=F3EDE4" alt="Flask" />
  <img src="https://img.shields.io/badge/scikit--learn-1C1917?style=flat-square&logo=scikitlearn&logoColor=F7931E" alt="scikit-learn" />
  <img src="https://img.shields.io/badge/Python-1C1917?style=flat-square&logo=python&logoColor=E6B35A" alt="Python" />
</p>

<p>
  <a href="#-whats-new-in-v200">What's New</a> •
  <a href="#-core-features">Features</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-ml--offline-pipeline">ML Pipeline</a> •
  <a href="#-compatibility-engine">Compatibility</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-credits--maintainer">Credits</a>
</p>

</div>

---

> **Why Reclet v2.0.0?**
> After Letterboxd prohibited automated profile scraping in December 2025, traditional live-scraping recommenders stopped working. **Reclet v2.0.0** revives and reimagines the experience with a **zero-scraping offline engine**, one-click **Load Reel (`.zip`)** profile imports, an expanded **2025–2026 catalog of 136,631 films, TV shows, and short films**, and a warm **35mm dark cinema UI**.

---

## ✨ What's New in v2.0.0

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎞️ Load Reel — Offline Zero-Scraping Mode</h3>
      <p>Upload your official Letterboxd export (<code>.zip</code>) directly via the <strong>Load Reel</strong> button beside <strong>Curate Films</strong>. Reclet validates and unpacks your archive safely, matches ratings against the local catalog, turns green (<strong>Reel Loaded</strong>), and lets you fine-tune every filter before curating — no live scraping or external database required.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🎬 Expanded 2025–2026 Catalog (136,631 Titles)</h3>
      <p>Ships with a lightweight local CSV catalog covering <strong>110,383 feature films</strong>, <strong>26,248 TV shows</strong>, and verified <strong>short films</strong> (677 short movies &amp; 10,998 short series under 40 min) with releases through 2026 — and <strong>zero poster downloads</strong> to stay fast and bandwidth-friendly.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🕯️ 35mm Cinema UI &amp; Persistent Workspace</h3>
      <p>Complete visual overhaul in a warm darkroom palette (<code>#141210</code> obsidian, <code>#E05A47</code> cinema coral, <code>#E6B35A</code> projection gold) with redesigned movie cards, runtime &amp; TV badges, charts, and <strong>persistent React Context state</strong> so switching to Stats, Watchlist, Match, or FAQ never erases your loaded reel or recommendations.</p>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Instant Local Caching &amp; Modular Cloud Support</h3>
      <p>Sub-second catalog slicing with in-memory caching and automatic cache invalidation whenever a new <code>.zip</code> reel is uploaded. Runs completely locally out of the box, while still supporting optional <strong>Supabase</strong>, <strong>Upstash Redis</strong>, and <strong>OpenAI GPT-5 Nano</strong> natural-language filters.</p>
    </td>
  </tr>
</table>

---

## 🧭 Core Features

| Module | Route | What It Does |
| :--- | :---: | :--- |
| **Curate (Recommendations)** | `/` | Trains a personalized **Random Forest** content-based model on your ratings to rank top 96 unseen films & shows. Supports solo & multi-user group overlap, manual filters, natural-language filters, grid/carousel views, shareable cards, and Letterboxd-compatible CSV export. |
| **Load Reel (`.zip` Import)** | `/` | Click **Load Reel** to import your Letterboxd data archive locally (up to 25 MB, zip-slip protected). Matches rated films, watched films, and watchlist with `±1 year` release-year tolerance. |
| **Rating Predictions** | `/` | Paste specific Letterboxd film URLs to predict what star rating you would give each title using your trained preference model. |
| **Profile Statistics** | `/statistics` | Computes mean & standard deviation for User Rating, Letterboxd Rating, Rating Differential, and Rating Count; assigns your **Movie Rating Style** & **Obscurity Rating** percentiles; charts per-genre averages, era averages (Silent → Modern), and rating distributions. |
| **Watchlist Picker** | `/watchlist` | Picks 12 titles from one or multiple watchlists — either **Random** or **AI-Ranked** by predicted enjoyment, with optional multi-user **Overlap** (intersection) or **Union** mode. |
| **Taste Compatibility** | `/compatibility` | Compares two Letterboxd profiles across **Film**, **Genre**, and **Era** scores (0–100), surfacing **Shared Favorites** (both ≥ 4.5★) and **Polarizing Watches** (≥ 2.0★ gap). |
| **FAQ, Metrics & Notes** | `/faq` · `/metrics` · `/release-notes` | Interactive methodology guide, application analytics, and full version history from `v1.0.2` through `v2.0.0`. |

---

## 🏗️ System Architecture

Reclet separates the **React 18 + TypeScript** curatorial frontend from the **Flask async REST API**, defaulting to a self-contained offline data layer (`136,631` titles + local user archives) while keeping cloud integrations optional.

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/diagrams/architecture-light.svg" />
    <img alt="Reclet System Architecture Diagram" src="docs/diagrams/architecture-dark.svg" width="100%" />
  </picture>
</div>

<br />

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Material UI (MUI), Recharts, Framer Motion, React Router v6 |
| **Backend** | Python, Flask (async), Werkzeug, Flask-CORS, Pydantic |
| **ML & Geometry** | `scikit-learn` (Random Forest, Ridge Regression), `pandas`, `numpy`, `Shapely` |
| **Offline Data & Cache** | Bundled 2025–2026 CSV catalog (`backend/data/local/movie_data.csv`), local `.zip` extractor, built-in In-Memory TTL cache |
| **Optional Cloud** | Supabase (PostgreSQL), Upstash Redis, OpenAI GPT-5 Nano (natural-language filter inference) |

---

## 🧠 ML & Offline Pipeline

Unlike collaborative filtering (which relies on other users' taste overlap), Reclet uses **content-based filtering**: a fresh **Random Forest regressor** is trained per user exclusively on their own rating history and film metadata.

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/ml-pipeline-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/diagrams/ml-pipeline-light.svg" />
    <img alt="Reclet Load Reel and Personalized ML Pipeline" src="docs/diagrams/ml-pipeline-dark.svg" width="100%" />
  </picture>
</div>

<details>
<summary><strong>📊 Inspect the 25 Training Features &amp; Local Catalog Breakdown</strong></summary>

<br />

**Target Variable:** `user_rating` (`float`, 0.5 – 5.0 stars)

**25 Metadata Training Features:**
- **Continuous / Encoded (6):** `release_year`, `runtime`, `genres` (bitmask), `country_of_origin`, `letterboxd_rating`, `letterboxd_rating_count`
- **Genre Indicators (19):** `is_action`, `is_adventure`, `is_animation`, `is_comedy`, `is_crime`, `is_documentary`, `is_drama`, `is_family`, `is_fantasy`, `is_history`, `is_horror`, `is_music`, `is_mystery`, `is_romance`, `is_science_fiction`, `is_tv_movie`, `is_thriller`, `is_war`, `is_western`
- **Format Indicator (1):** `is_movie` (`1` = feature/short film, `0` = TV show/series)

**Local Catalog Summary (`backend/data/local/movie_data.csv`):**

| Metric | Count |
| :--- | ---: |
| Total Catalog Titles | **136,631** |
| Feature & Short Movies | **110,383** |
| TV Shows & Miniseries | **26,248** |
| Verified Short Films (`< 40 min`) | **677** |
| Short-Form TV Series (`< 40 min`) | **10,998** |
| Release Year Coverage | **Up to 2026** |
| Bundled Poster Image Downloads | **0 (Lightweight Metadata Only)** |

</details>

---

## 🤝 Compatibility Engine

When comparing two profiles, Reclet quantifies taste alignment across three independent mathematical dimensions — each normalized to a clean **`0–100`** scale:

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/compatibility-flow-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/diagrams/compatibility-flow-light.svg" />
    <img alt="Reclet Compatibility Scoring Engine Diagram" src="docs/diagrams/compatibility-flow-dark.svg" width="100%" />
  </picture>
</div>

- **Film Compatibility (`0–100`)** — Fits a **Ridge Regression** model per user to extract normalized preference vectors, computes their **cosine similarity** in `[-1, 1]`, and rescales to `[0, 100]`.
- **Genre Compatibility (`0–100`)** — Plots each user's per-genre average ratings as a radar polygon in Cartesian space (`Shapely`) and calculates **Intersection over Union (IoU)** area.
- **Era Compatibility (`0–100`)** — Compares decade-level rating averages (1880–2026) via normalized **L1 (Manhattan) distance**, inverted to `100 × (1 - d)`.

---

## 🚀 Quick Start

Reclet runs **100% locally in offline mode** — no Supabase, Redis, or OpenAI API keys required.

### 1. Clone the Repository

```bash
git clone https://github.com/philopateerreda/Reclet.git
cd Reclet
```

### 2. Start the Flask Backend (`:3000`)

**Windows (PowerShell):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Set-Content -Path .env -Value "LOCAL_MODE=true"
python main.py
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo "LOCAL_MODE=true" > .env
python main.py
```

### 3. Start the React Frontend (`:5173`)

Open a second terminal:

```bash
cd frontend
npm install
echo "VITE_BACKEND_URL=http://127.0.0.1:3000" > .env
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Load Your Letterboxd Reel (No Scraping Needed)

1. On Letterboxd, go to **Settings → Data → Export Your Data** to download your `.zip` archive.
2. In Reclet, click **Load Reel** next to **Curate Films** and select your `.zip` file.
3. Once the button turns green (**Reel Loaded**), fine-tune your filters (genres, release years, runtime, short films/TV, popularity, watchlist) and click **Curate Films**.

<details>
<summary><strong>🔧 Optional Environment Variables, Tests &amp; API Reference</strong></summary>

<br />

**Optional `backend/.env` Variables:**
```env
LOCAL_MODE=true               # Default offline CSV + Load Reel mode
OPENAI_API_KEY=               # Optional: enables Natural Language Filter mode (GPT-5 Nano)
SUPABASE_URL=                 # Optional: cloud PostgreSQL catalog/logs
SUPABASE_KEY=                 # Optional: cloud Supabase key
SUPABASE_HOST=                # Optional: cloud Supabase host
UPSTASH_REDIS_REST_URL=       # Optional: distributed Redis cache
UPSTASH_REDIS_REST_TOKEN=     # Optional: distributed Redis token
```

**Run Offline Backend Test Suite:**
```bash
cd backend
pytest test/test_local_mode.py
```

**Primary API Endpoints (`backend/main.py`):**
| Method | Endpoint | Purpose |
| :---: | :--- | :--- |
| `POST` | `/api/upload-letterboxd-zip` | Validate & extract uploaded Letterboxd `.zip` archive into `local_users/` |
| `POST` | `/api/get-recommendations` | Generate top 96 filtered recommendations (solo or multi-user) |
| `POST` | `/api/get-natural-language-recommendations` | Parse natural-language prompt into filters and curate films |
| `POST` | `/api/get-prediction-recommendations` | Predict personalized ratings for specific Letterboxd film URLs |
| `POST` | `/api/get-statistics` | Compute profile stats, genre/era breakdowns, histograms & percentiles |
| `POST` | `/api/get-watchlist-picks` | Pick 12 random or AI-ranked titles from solo/group watchlists |
| `POST` | `/api/get-compatibility` | Calculate Film, Genre & Era compatibility between two users |
| `GET` | `/api/get-release-notes` · `/api/get-frequently-asked-questions` | Fetch version history & FAQ data |

</details>

---

## 📁 Project Structure

```text
Reclet/
├── backend/
│   ├── data/
│   │   ├── local/
│   │   │   ├── movie_data.csv            # 136,631-title 2025–2026 offline catalog
│   │   │   └── user_statistics.csv       # Baseline percentile stats
│   │   ├── faq.json                      # FAQ content
│   │   └── release_notes.json            # Full changelog (v1.0.2 – v2.0.0)
│   ├── data_processing/
│   │   ├── local_data.py                 # Offline CSV loader & safe .zip archive extractor
│   │   ├── database.py                   # Dual offline/cloud data access & caching
│   │   ├── compatibility.py              # Ridge, Shapely Polygon IoU & L1 Era scoring
│   │   ├── calculate_user_statistics.py  # Profile analytics & percentile calculations
│   │   └── watchlist_picks.py            # Solo & group watchlist picker
│   ├── model/
│   │   ├── recommender.py                # Per-user Random Forest recommender & merger
│   │   └── inference/                    # Natural-language filter parser
│   ├── test/test_local_mode.py           # Offline mode & .zip upload pytest suite
│   └── main.py                           # Flask async API entry point
├── frontend/
│   ├── public/reclet-logo.png            # Reclet app icon & favicon
│   └── src/
│       ├── contexts/                     # Persisted Recommendation, Filter & CardView contexts
│       ├── components/                   # Curate workbench, Load Reel button, cards & charts
│       ├── pages/                        # Home, Statistics, Watchlist, Compatibility, FAQ, Notes
│       └── theme.ts                      # 35mm dark cinema MUI theme tokens
├── docs/
│   └── diagrams/                         # Pele-rendered dark & light architecture SVGs
└── LICENSE                               # MIT License
```

---

## 🙏 Credits & Maintainer

### Reclet v2.0.0 — Maintained by **Philopateer Reda**

<p>
  <a href="https://github.com/philopateerreda"><img src="https://img.shields.io/badge/GitHub-philopateerreda-1C1917?style=for-the-badge&logo=github&logoColor=F3EDE4" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/philopateer-reda-054881202/"><img src="https://img.shields.io/badge/LinkedIn-Philopateer_Reda-1C1917?style=for-the-badge&logo=linkedin&logoColor=E6B35A" alt="LinkedIn" /></a>
  <a href="https://letterboxd.com/philopateerR/"><img src="https://img.shields.io/badge/Letterboxd-philopateerR-1C1917?style=for-the-badge&logo=letterboxd&logoColor=5BC489" alt="Letterboxd" /></a>
  <a href="https://www.facebook.com/filopateer.reda"><img src="https://img.shields.io/badge/Facebook-Philopateer_Reda-1C1917?style=for-the-badge&logo=facebook&logoColor=E05A47" alt="Facebook" /></a>
  <a href="mailto:philopateerredak@gmail.com"><img src="https://img.shields.io/badge/Email-philopateerredak%40gmail.com-1C1917?style=for-the-badge&logo=gmail&logoColor=E05A47" alt="Email" /></a>
</p>

### Original Project Heritage

Reclet v2.0.0 builds upon the foundational work (`v1.0.2 – v1.5.3`) originally created by **Victor Verma** in **[Letterboxd-Movie-Recommendations](https://github.com/victorverma3/Letterboxd-Movie-Recommendations)**, which itself was inspired by Sam Learner's collaborative-filtering Letterboxd recommender.

---

<div align="center">
  <sub>Licensed under the <a href="LICENSE">MIT License</a> · Copyright © 2026 Victor Verma &amp; Philopateer Reda</sub><br />
  <sub>Architecture &amp; pipeline diagrams rendered to standalone dark/light SVGs using <a href="https://github.com/obsidianmd/pele">Pele</a></sub>
</div>
