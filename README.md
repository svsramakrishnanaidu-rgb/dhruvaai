![An illustrated patchwork of Andhra Pradesh rice fields and irrigation channels after the monsoon](docs/artwork/cover.webp)

# DHRUVA AI

Explore Andhra Pradesh agriculture by district, crop and growing condition. The district registry contains 26 entries, and the calculator reference table covers 18 crops. The app brings those local records together with separate weather and market views.

[Project website](https://dhruvaai.lovable.app/) · [Try a calculator](#work-through-a-calculation) · [Engineering guide](ENGINEERING_GUIDE.md) · [Original brief](docs/ORIGINAL_PROJECT_BRIEF.md)

## How the district crop list is assembled

~~~mermaid
flowchart TD
    D["District name or slug"] --> R["Find the district entry"]
    R --> E["Resolve its curated crop slugs"]
    D --> M["Find crops tagged for the district"]
    E --> U["Append unique crops by slug"]
    M --> U
    U --> G["Display the district crop gallery"]
~~~

A lookup begins with the district’s explicitly listed crops, preserving their order. It then appends matching crop records that have not already appeared. A set of crop slugs prevents duplicates even when a crop occurs in both sources. [District lookup](src/data/ap-districts.ts) · [Crop index](src/data/crops/index.ts)

## Work through a calculation

The water-depth helper multiplies a crop coefficient by a reference depth per day and a duration. One millimetre across one square metre corresponds to one litre. The helper uses 4,046.86 m² per acre and rounds the displayed depth and volume separately. [Calculator source](src/lib/calculators.ts)

With Node.js 24, run the included arithmetic example from the repository root.

~~~sh
node examples/water-depth.mjs
~~~

For illustrative inputs of `1 × 4 mm/day × 5 days`, the program returns **20 mm** and **80,937 litres per acre**. It illustrates a unit conversion. Farm-specific irrigation decisions need local inputs. [Example program](examples/water-depth.mjs) · [Calculator interface](src/routes/calculators.tsx)

## Run locally

~~~sh
bun install --frozen-lockfile
bun run dev
~~~

Use the address printed by Vite. For optional integrations, consult the [environment template](.env.example). Weather observations and market quotations depend on the configured source and observation time.

| To explore | Start here |
| --- | --- |
| District selection and detail pages | [District index](src/routes/districts.index.tsx) |
| Crop reference records | [Crop modules](src/data/crops) |
| Reproducing a production build | [Build workflow](.github/workflows/quality.yml) |

<details>
<summary>Full project reference, implementation notes and limitations</summary>

## Overview

DHRUVA AI brings agricultural information into a mobile-friendly interface for Indian farmers and learners. The repository includes a React/TanStack Start application, crop and district information, location-aware interfaces, and routes for agricultural decision-support tools.

**Project status:** Application source is present; this review inspected the route definitions, root layout, home screen and package configuration. Live service availability, agricultural accuracy, data coverage and end-to-end functionality have not been independently validated. This is an independent project, not an official agricultural advisory service.

## Explore the application

| Area | Source evidence / route |
| --- | --- |
| Crop library and detail pages | `/crops`, crop detail route |
| District information and atlas | `/districts`, district detail route, `/atlas` |
| Weather and market dashboards | `/weather`, `/market` |
| Calculators and rotation | `/calculators`, `/rotation` |
| Disease information and schemes | `/diseases`, `/schemes` |
| Analytics and paddy-focused information | `/analytics`, `/paddy-future` |
| Permissions and supporting interfaces | `/permissions`, `/about`, `/contact` |

Route presence is evidence of application structure, not proof that every underlying integration works or that all displayed data is current.

## Technology stack

| Layer | Technologies declared in the repository |
| --- | --- |
| Application | React 19, TypeScript, TanStack Start and Router |
| Data fetching | TanStack Query |
| Build | Vite 8, Lovable TanStack configuration |
| UI | Tailwind CSS 4, Radix UI, Lucide |
| Motion and visualizations | GSAP, Framer Motion, Three.js, Recharts |
| Integrations | Supabase SDK, Google Maps marker clustering, Lovable MCP tooling |
| Dependency management | Bun lockfile |

Installed dependencies are not evidence of configured or working external services.

## Local development

Install Git and Bun, and use a Node.js version compatible with the Vite toolchain. The committed Bun lockfile should be used for reproducible dependency installation.

```bash
git clone https://github.com/svsramakrishnanaidu-rgb/dhruvaai.git
cd dhruvaai
cp .env.example .env  # optional integration configuration
bun install --frozen-lockfile
bun run dev
```

Open the local development URL printed in the terminal.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start local development |
| `bun run lint` | Run the configured ESLint checks |
| `bun run build` | Build the application |
| `bun run preview` | Preview a compatible local build |

These are existing package scripts; successful execution is not claimed here. Some integrations may require environment configuration. Do not add duplicate Vite plugins already supplied by the Lovable configuration. The GitHub Actions workflow requires TypeScript type-checking and a production build; ESLint currently runs as a non-blocking baseline while existing lint findings are triaged.

## Architecture

```mermaid
flowchart TD
  U[Mobile or desktop user] --> R[TanStack Router]
  R --> H[Home and feature routes]
  H --> C[Crop and district information]
  H --> L[Location preferences]
  H --> W[Weather and market interfaces]
  R --> P[Root providers and shared UI]
```

| File | Responsibility |
| --- | --- |
| [src/routes/index.tsx](src/routes/index.tsx) | Responsive home and feature entry points |
| [src/routes/__root.tsx](src/routes/__root.tsx) | App shell, query provider, shared UI and error states |
| [src/routeTree.gen.ts](src/routeTree.gen.ts) | Generated route inventory |
| [vite.config.ts](vite.config.ts) | Build configuration |
| [package.json](package.json) | Dependencies and development commands |

## Data quality and safety

See [SECURITY.md](SECURITY.md) for private vulnerability reporting and release safeguards.

- Treat crop guidance, fertilizer estimates, disease information and market prices as informational, not guaranteed recommendations.
- Verify agricultural inputs against local soil tests, product labels, qualified agricultural extension advice and current official sources. Do not rely on an unvalidated AI diagnosis for pesticide selection.
- Display source, observation time, geography and units for dynamic data. Clearly label stale, sample or unavailable data.
- Request only necessary location permissions; provide a manual district selection option wherever possible.
- Keep server credentials out of version control and client-exposed `VITE_*` values. Review authorization for any database or MCP endpoint before public use.

## Reviewer walkthrough

| Scenario | What to check |
| --- | --- |
| Browse a crop | Correct crop-specific content and navigation |
| Change a district | Consistency of location-dependent information |
| Open weather or market | Source, timestamps, unavailable-data states |
| Use a calculator | Area and unit handling, valid input, transparent assumptions |
| Test mobile and desktop | Layout, keyboard navigation, readability and reduced motion |

This is a proposed manual test plan, not an executed test report.

## Roadmap

- [ ] Validate sources and dates for crop, district, weather and market data.
- [ ] Verify calculator formulas and safe boundaries with domain experts.
- [ ] Record lint/build results and add appropriate automated tests.
- [ ] Review permissions, third-party integrations and server-side secrets.
- [ ] Document verified screenshots and end-to-end user journeys.

## Project origins

Built with [Lovable](https://lovable.dev). The original design requirements are preserved in [the project brief](docs/ORIGINAL_PROJECT_BRIEF.md); requirements in that document are not verified feature claims.

The existing application metadata credits **Bhaskar, Ravi, Ramakrishna and Vinay**.

[GitHub repository](https://github.com/svsramakrishnanaidu-rgb/dhruvaai) · [Lovable web app](https://dhruvaai.lovable.app/) · [Developer portfolio](https://github.com/svsramakrishnanaidu-rgb)

The hosted link comes from the original project README; current availability has not been verified.

<div align="center"><sub>Technology for informed agricultural decisions · Built with care · Verify before acting</sub></div>

## Engineering guide

[Explore working mechanisms, architecture diagrams and acceptance criteria](ENGINEERING_GUIDE.md). The guide distinguishes documented functionality from proposed improvements and tests that still require execution.

</details>
