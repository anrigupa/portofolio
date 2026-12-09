# Graph Report - portofolio  (2026-10-28)

## Corpus Check
- Corpus is ~16,681 words - fits in a single context window. You may not need a graph.

## Summary
- 107 nodes · 142 edges · 12 communities (8 shown, 4 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.89)
- Token cost: 700 input · 300 output

## Community Hubs (Navigation)
- TypeScript Configuration
- Package Manifest & Scripts
- Landing Page & UI Elements
- App Layout & Hero Avatar
- Portfolio Content & Timeline Data
- Contact Section & Brand Icons
- Core Runtime Dependencies
- Development Tooling & Types
- Three.js Interactive Background
- Next.js Configuration

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `react` - 10 edges
3. `lucide-react` - 7 edges
4. `App()` - 7 edges
5. `scripts` - 4 edges
6. `ContactSection()` - 4 edges
7. `ProfileAvatar()` - 4 edges
8. `next` - 3 edges
9. `three` - 3 edges
10. `BrandLogo()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `BrandLogo()` --references--> `Wfufu Mascot Logo`  [INFERRED]
  src/app/page.tsx → public/logo.webp
- `Navbar()` --references--> `Wfufu Mascot Logo`  [INFERRED]
  src/components/Navbar.tsx → public/logo.webp
- `ProfileAvatar()` --references--> `Developer Profile Portrait`  [INFERRED]
  src/components/ProfileAvatar.tsx → public/profile.webp
- `PORTFOLIO_DATA` --references--> `Developer Profile Portrait`  [INFERRED]
  src/data/portfolioData.ts → public/profile.webp
- `ContactSection()` --indirect_call--> `GithubIcon()`  [INFERRED]
  src/components/ContactSection.tsx → src/components/icons/BrandIcons.tsx

## Import Cycles
- None detected.

## Communities (12 total, 4 thin omitted)

### Community 0 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 1 - "Package Manifest & Scripts"
Cohesion: 0.12
Nodes (15): name, private, scripts, build, dev, start, version, framer-motion (+7 more)

### Community 2 - "Landing Page & UI Elements"
Cohesion: 0.24
Nodes (11): Wfufu Mascot Logo, lucide-react, App(), BrandLogo(), Github(), Instagram(), Linkedin(), ProfilePhotoAvatar() (+3 more)

### Community 3 - "App Layout & Hero Avatar"
Cohesion: 0.18
Nodes (8): Developer Profile Portrait, next, metadata, HeroSection(), HeroSectionProps, ProfileAvatar(), ProfileAvatarProps, PORTFOLIO_DATA

### Community 4 - "Portfolio Content & Timeline Data"
Cohesion: 0.27
Nodes (6): AboutSkillsSectionProps, TimelineSectionProps, EducationItem, ExperienceItem, PortfolioData, SkillItem

### Community 5 - "Contact Section & Brand Icons"
Cohesion: 0.38
Nodes (8): react, ContactSection(), ContactSectionProps, GithubIcon(), IconProps, InstagramIcon(), LinkedinIcon(), ContactsInfo

### Community 6 - "Core Runtime Dependencies"
Cohesion: 0.22
Nodes (9): dependencies, framer-motion, lucide-react, next, react, react-dom, @react-three/drei, @react-three/fiber (+1 more)

### Community 7 - "Development Tooling & Types"
Cohesion: 0.40
Nodes (5): devDependencies, tailwindcss, @tailwindcss/turbopack, @types/node, typescript

## Knowledge Gaps
- **8 isolated node(s):** `@react-three/drei`, `@react-three/fiber`, `framer-motion`, `react-dom`, `@tailwindcss/turbopack` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 59 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Contact Section & Brand Icons` to `Package Manifest & Scripts`, `Landing Page & UI Elements`, `App Layout & Hero Avatar`, `Portfolio Content & Timeline Data`, `Three.js Interactive Background`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `App()` (e.g. with `Github()` and `Instagram()`) actually correct?**
  _`App()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@react-three/drei`, `@react-three/fiber`, `framer-motion` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Landing Page & UI Elements` to `Package Manifest & Scripts`, `App Layout & Hero Avatar`, `Portfolio Content & Timeline Data`, `Contact Section & Brand Icons`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Package Manifest & Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `Core Runtime Dependencies` to `Package Manifest & Scripts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._