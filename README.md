# Narad Studio — Full-Stack MERN Microservices Agency Website

A bold, responsive, scroll-choreographed creative agency platform for **Narad Studio** (Branding, Graphic Design & Video Editing), engineered to strictly follow **Narad Studio Brand Guidelines v1.0 (December 2026)** and powered by a scalable **MERN microservices backend** with OOP design patterns.

---

## 1. Brand Identity Alignment

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Narad Maroon** | `#8A1E2D` | Primary accent, statement blocks, hero highlights, CTAs (55%) |
| **Charcoal Black** | `#211D1D` | Dark editorial sections, primary body copy, outline controls (20%) |
| **Soft Cream** | `#F7F2EC` | Clean primary canvas & high-contrast light sections (20%) |
| **Studio Gold** | `#C49B56` | Accents, badges, eyebrows, starburst seals (5% — never white text on Gold) |
| **Headings** | `Poppins Bold/ExtraBold` | Display titles, navigation, pills, buttons |
| **Body** | `Open Sans Regular` | Long-form reading, captions, form controls (16px base) |
| **WhatsApp** | `+91 94097 17999` | Sticky right-side corner authentic WhatsApp floating button |

### Sitemap (7 Core Pages)
1. **Home** (`/`) — Cursor-tracking geometric hero mascot, inline pill cutouts statement, sticky horizontal Selected Work gallery, interactive rotating What We Do dial, animated count-up stats & dual opposite-direction client marquee, sticky 4-step reaction journey, tilted testimonial deck, waving mascot closing banner, and peeking-heads footer.
2. **Studio** (`/studio`) — Studio showcase, sticky stacking Brand Pillars (`Bold`, `Clear`, `Reliable`), full capabilities breakdown.
3. **Growth** (`/growth`) — Performance creative pillars & 4-week sprint roadmap.
4. **AI** (`/ai`) — Human-first AI workflows, capabilities, and safety guardrails.
5. **Work** (`/work` & `/work/:slug`) — Filterable portfolio grid & rich editorial case studies.
6. **About** (`/about`) — Mission, brand voice, team crew, interactive FAQ accordion, and live microservice health monitor.
7. **Careers** (`/careers`) — Filterable open roles & validated job application flow.

---

## 2. System Design & Microservices Architecture

```mermaid
flowchart LR
  Client["React 19 + Vite + Framer Motion\n(Port 5173)"] --> GW["API Gateway\n(Port 5000)\nCORS · Helmet · Rate Limit · Circuit Breaker"]
  GW --> CS["Content Service (5001)\nProjects · Services · Growth · AI · Team · FAQs\nLRU/TTL Cache · BFF Home Bundle"]
  GW --> IS["Inquiry Service (5002)\nProject Briefs · Newsletter · WhatsApp Events"]
  GW --> CA["Careers Service (5003)\nOpen Roles · Applications"]
  CS --> DB[("MongoDB via Mongoose\n(auto-fallback to JSON store in dev)")]
  IS --> DB
  CA --> DB
```

### OOP & Advanced Engineering Patterns Applied
- **Singleton Pattern** — `EnvConfig` centralizes validated environment & port configuration.
- **Strategy & Factory Patterns** — `DatabaseAdapterFactory` swaps seamlessly between `MongoDatabaseAdapter` (Mongoose pool) and `JsonFileDatabaseAdapter` (zero-config local persistence when MongoDB isn't running).
- **Abstract Repository Pattern** — `BaseRepository` exposes unified CRUD (`findAll`, `findById`, `create`, `updateById`, `count`, `seedIfEmpty`) over either persistence strategy.
- **Abstract Service Layer + Cache-Aside** — `BaseService` integrates `CacheManager` (bounded LRU + TTL ready for Redis swap).
- **Abstract Base Controller** — Standardizes JSON response envelopes, pagination parsing, and async error propagation.
- **Circuit Breaker Pattern** — `CircuitBreaker` (`CLOSED → OPEN → HALF_OPEN`) isolates failures per downstream microservice in the API Gateway.
- **Structured Logging & Distributed Tracing** — `X-Request-Id` correlation headers propagated across Gateway → Microservices.
- **Zod Validation & Sliding-Window Rate Limiting** — Defends all public write endpoints (`inquiries`, `newsletter`, `applications`).

---

## 3. Quick Start (Local Development)

```bash
# 1. Install dependencies (root helper or manually per folder)
npm --prefix backend install
npm --prefix frontend install

# 2. Start all 3 microservices + API Gateway (Port 5000) + React Frontend (Port 5173)
npm run dev
```

Or run backend and frontend separately:
```bash
npm run dev:backend   # Boots 5001, 5002, 5003, and Gateway 5000
npm run dev:frontend  # Boots Vite dev server on http://localhost:5173
```

### Production (Docker Compose with MongoDB & Redis)
```bash
docker compose up --build
```

---

## 4. API Endpoints (via Gateway `http://localhost:5000/api/v1`)

| Method | Endpoint | Microservice | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Gateway | Aggregated real-time health & circuit states |
| `GET` | `/system/architecture` | Gateway | Live platform topology metadata |
| `GET` | `/home-bundle` | Content | Single round-trip BFF payload for Home page |
| `GET` | `/projects?category=` | Content | Filterable portfolio projects |
| `GET` | `/projects/:slug` | Content | Case study detail + next/prev navigation |
| `GET` | `/services` · `/growth` · `/ai` | Content | Capabilities & specialized page payloads |
| `GET` | `/team` · `/faqs` · `/stats` | Content | Studio crew, FAQs, and count-up metrics |
| `POST` | `/inquiries` | Inquiry | Submit validated project brief |
| `POST` | `/newsletter` | Inquiry | Idempotent Studio Notes subscription |
| `POST` | `/events/whatsapp-click` | Inquiry | Lightweight WhatsApp CTA analytics |
| `GET` | `/jobs?department=` | Careers | Filterable open positions |
| `POST` | `/applications` | Careers | Submit job application |

---

## 5. Folder Highlights
- `backend/shared/` — Shared OOP kernel (`EnvConfig`, `AppError`, `Logger`, `CacheManager`, `CircuitBreaker`, `DatabaseAdapter`, `BaseRepository`, `BaseService`, `BaseController`, middleware).
- `backend/services/` — Standalone Express microservices (`content-service`, `inquiry-service`, `careers-service`).
- `backend/gateway/` — API Gateway with `ProxyClient` circuit-breaker routing.
- `frontend/src/components/mascot/` — Cursor-tracking geometric hero mascot & starburst stickers.
- `frontend/src/components/sections/` — FuzzPro-inspired animated sections re-themed in Narad Studio's brand system.
- `frontend/src/components/layout/WhatsAppFloat.jsx` — Sticky right-corner authentic WhatsApp button (`+91 94097 17999`).
