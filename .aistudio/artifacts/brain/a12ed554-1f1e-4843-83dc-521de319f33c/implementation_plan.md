# Ritik Raj — 3D Software Developer Portfolio

A single-page, dual-theme personal portfolio for software developer **Ritik Raj** showcasing his verified engineering background, published mobile and web products, real screenshots, interactive project gallery, and a lightweight, mouse-responsive 3D hero sculpture. Every piece of copy, media, and link is grounded in his uploaded CV (`Ritik_Raj_4eb2bd30.pdf`), 14 provided screenshots, and confirmed Phase 1 decisions—with zero fabricated metrics, screenshots, or placeholder actions.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following decisions were confirmed during clarification and will govern the build. Please review the remaining open notes before approving.

- **Confirmed — Email & Experience Scope**: Publicly display `ritikra3rrr@gmail.com` (omitting `ritik.mca25@cs.du.ac.in` and phone number `+91 9693452199`). Include **both** CV-verified roles in the Experience timeline: **Freelance Full-Stack Developer (Jan 2024 – Present)** and **UVB Digital — Full-Stack Developer Intern (Aug 2023 – Oct 2023)**.
- **Confirmed — Video Downloader Link & LinkPod-Server**: Omit the third-party Chrome Web Store link (`lmjnegcaeklhafolokijcfjliaokphfk`, which belongs to Video DownloadHelper) and link strictly to the GitHub repository alongside your real popup screenshots. Present **LinkPod-Server** with a clean typographic architecture card referencing its companion backend role—no fabricated screenshots, endpoints, or invented features.
- **Confirmed — Typography & Portrait Treatment**: Pair **Outfit** (display/headings) with **DM Sans** (body prose) and **JetBrains Mono** strictly for tabular numerals and subtle technical metadata. Frame your studio portrait (`my_pic_1_dd0293ea.jpeg`) with refined desaturation and a subtle cool violet-indigo edge tone so the bright green backdrop harmonizes seamlessly with the dark obsidian aesthetic.
- **Confirmed — Contact Form Handling**: Hide the phone number. Provide a validated Name, Email, and Message form backed by a transparent `mailto:` submission flow (clearly noting it opens the user's email app, with zero fake "sent to server" state), plus a one-click copy-email button.

> [!NOTE]
> **Two Minor Verifications Before Final Polish**:
> 1. **NeetCode & GeeksforGeeks Counts**: Your CV verifies **457+ LeetCode problems**, the **Masai School Full Stack Web Development Certificate**, and **3 collaborative project wins**. It does *not* list `100 NeetCode` or `22 GeeksforGeeks`. Unless you request otherwise, we will highlight the verified `457+ LeetCode` figure (linked to `leetcode.com/u/ritikraj07/`) and keep the achievement section grounded without unverified secondary counts.
> 2. **LinkPod-Server Details**: `ritikraj07/LinkPod-Server` is not publicly indexed on GitHub (only `LinkPod-Client` appears publicly). If you share its README summary or tech stack before approving, we can enrich that card immediately; otherwise it will render cleanly as a concise companion-server card linking to your provided URL.
> 3. **CV Download Button**: We can copy `Ritik_Raj_4eb2bd30.pdf` directly as a downloadable **Resume** link in the About/Hero area if you'd like recruiters to download it—note that the PDF contains your DU email and phone number, so let us know if you'd prefer it omitted for privacy.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Ritik Raj's engineering work as a recruiter-ready, interactive editorial portfolio with an interactive 3D hero focal piece, smooth dual-theme switching (Dark default / persistent Light mode), category-filtered project showcase, fullscreen multi-screenshot lightbox viewer for real app captures, structured CV-verified skills and timeline, achievements, and a working contact workflow.
- **Target Audience / Persona**: Recruiters, engineering managers, startup founders, and collaborators evaluating Ritik for full-stack, mobile (React Native), real-time backend (Node.js/Socket.IO), or browser extension engineering roles.
- **Key Value**: Moves beyond static fresher templates by pairing real shipped products (**Dayly** on Google Play, **Omegly** live at `omegly.in`, **PharmaPrime** RBAC field app, **Media Downloader** Manifest V3 extension) with restrained 3D craft, fast performance, and honest engineering presentation.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **First Impression (Hero)**: Visitor lands on a full-viewport split hero. Left column delivers the clear typographic pitch (`Building Digital Experiences That Matter.` / `Hi, I'm Ritik Raj — Software Developer.`), primary CTA (**View Projects**), secondary CTA (**Contact Me**), and direct social links (**GitHub**, **LinkedIn**, **YouTube**). Right column displays the lazy-loaded, mouse-responsive interactive 3D developer sculpture floating against a clean obsidian studio field with subtle violet and electric-blue rim lighting.
2. **Guided Scroll Narrative**: Smooth-scrolling single-page flow across **About**, **Skills**, **Projects**, **Experience**, **Achievements**, and **Contact**, tracked by an active section underline indicator in the sticky top navigation bar.
3. **Interactive Project Exploration**: Visitors filter featured projects via clean segmented tabs (`All`, `Mobile`, `Full-Stack`, `Extension`, `Backend`). Alternating wide editorial showcase cards display real project screenshots; clicking any screenshot opens a **fullscreen lightbox modal** with keyboard navigation (`←`, `→`, `Esc`), thumbnail strip, and screen captions (e.g., *Dayly — Activity Heatmap*, *Omegly — Preferences Modal*, *PharmaPrime — Admin Panel*).
4. **Theme Switching**: Clicking the persistent Light/Dark toggle switches the entire interface smoothly between deep obsidian neon-accented Dark mode (default) and warm crisp Light mode—updating CSS variables, surfaces, borders, text contrast, and 3D scene lighting polarity, persisted in `localStorage`.
5. **Contact & Copy Email**: Clicking **Copy email** copies `ritikra3rrr@gmail.com` with immediate visual feedback. Submitting the validated contact form composes and launches a pre-filled `mailto:` message (with clear note explaining client-side dispatch).

### Visual Identity & Theme

- **Aesthetic Direction**: Modern architectural dark studio portfolio—restraint over spectacle. Inspired by refined creative engineering monographs rather than loud cyberpunk gaming pages. Clean editorial rhythm, generous breathing room, crisp hairline dividers, single-level surface elevation, and zero decorative clutter (no `//` comment headers, no pulsing availability dots, no pill badge sandwiches, no ghost watermarks).
- **Color Palette & Dual-Theme Tokens (60–30–10 Budget)**:

| Role | Dark Theme (Default) | Light Theme | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas (60%)** | `#09090D` (Deep Obsidian) | `#F8F8FA` (Cool Off-White) | Page background |
| **Surface (30%)** | `#111118` / `#16161F` | `#FFFFFF` / `#F1F1F5` | Project cards, modals, input fields |
| **Border Hairline** | `rgba(255,255,255,0.08)` | `rgba(15,23,42,0.09)` | Crisp 1px structural dividers |
| **Primary Text** | `#F4F4F8` | `#11131A` | Headings & primary copy |
| **Muted Text** | `#9CA3B4` | `#525866` | Captions, metadata, descriptions |
| **Primary Accent (10%)** | `#8B5CF6` (Electric Violet) | `#6D28D9` (Deep Violet) | Primary CTA, focus rings, active tab |
| **Secondary Accent** | `#3B82F6` (Electric Blue) | `#2563EB` (Cobalt Blue) | Subtle 3D rim lighting & hover accents |

- **Dual-Theme Tailwind v4 Wiring**: Configured with `@custom-variant dark (&:where(.dark, .dark *));` directly below `@import "tailwindcss";` plus semantic CSS custom properties so every surface, card, modal, form input, and border transitions cleanly without split-brain contrast bugs or `!important` hacks.
- **Typography & Hierarchy**:
  - **Display & Headings**: `Outfit` (600–700 weight, tight tracking, `text-wrap: balance` to prevent orphan words). Hero headline sized `clamp(2.5rem, 4.4vw, 4rem)`.
  - **Body Prose**: `DM Sans` (400–500 weight, 15px–16px, 1.65 line-height, ~65ch max measure). Subtle `+0.01em` optical tracking in dark mode for crisp legibility.
  - **Tabular Data & Metadata**: `JetBrains Mono` strictly with `tabular-nums` for dates, problem counts (`457+`), and screenshot frame indices (`1 / 4`).
- **Component & Metadata Discipline**:
  - **Zero-Pill Metadata**: Tech stack tags, categories, and dates render as clean unboxed inline text separated by middots (`React Native · JavaScript · Expo`) rather than cluttered pill capsules. Only functional filter buttons use segmented button surfaces.
  - **No Cards-Within-Cards**: Use spacing and subtle hairline dividers inside showcase panels instead of nesting bordered boxes inside bordered boxes.

### Section-by-Section Layout

1. **Sticky Top Navigation Bar (Three-Zone Contract)**: Single crisp row, compact height (`≤ 64px`, well under mobile 15% cap). Left: `Ritik Raj` display wordmark (one line). Center: clean single-line text links (`About`, `Skills`, `Projects`, `Experience`, `Achievements`, `Contact`) with animated active-section underline. Right: persistent Light/Dark theme toggle button + mobile hamburger menu drawer on narrow screens. Subtle backdrop surface kicks in smoothly on scroll.
2. **Hero Section**: Full-viewport balanced split on desktop (`1440px` baseline). Left column holds the crisp intro, bold headline, concise tagline/summary, `View Projects` + `Contact Me` buttons, and inline icon links (`GitHub`, `LinkedIn`, `YouTube`). Right column hosts the unobstructed interactive 3D sculpture (`aspect` responsive, centered smoothly on mobile below copy with reduced complexity). Directly below the split sits a quiet full-width anchor bar highlighting verified proof points (`MCA · University of Delhi`, `Published on Google Play`, `457+ LeetCode Solved`, `Real-Time & Full-Stack`).
3. **About Me (`Beyond the Code.`)**: Asymmetric 2-column editorial layout. Left column holds the toned studio portrait (`my_pic_1_dd0293ea.jpeg`) inside a refined subtle-framed container with quiet gradient harmonization for the green backdrop and minimal caption (`Ritik Raj · Delhi, India`). Right column presents a concise, authentic narrative covering his MCA at University of Delhi (`2025–2027 Expected`, AI/ML/Data Mining/Recommender Systems coursework), BCA at Purnea University (`2021–2024`), hands-on product building, DSA foundation, and continuous learning.
4. **Technical Skills**: Interactive category view (clean underline/segmented filter tabs + responsive category grid). No arbitrary percentage bars. Categories grounded in CV + prompt:
   - **Frontend & Mobile**: React.js, React Native, Redux, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Material UI, Expo
   - **Backend & Real-Time**: Node.js, Express.js, REST APIs, Socket.IO, WebSockets, Authentication, RBAC
   - **Databases**: MongoDB, PostgreSQL (Basic)
   - **Languages**: JavaScript, TypeScript, Java, C++, SQL
   - **Tools, Testing & Extension**: Git, GitHub, Postman, Swagger, Jest, React Testing Library, Google Cloud, Chrome Extension Manifest V3 (Content Scripts, Service Workers, Chrome APIs)
   - **Core CS**: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks
5. **Featured Projects (Major Showcase)**: Clean segmented category filter bar (`All`, `Mobile`, `Full-Stack`, `Extension`, `Backend`) above **alternating wide editorial showcase cards** (distinct visual framing per project type—phone-frame triptychs for mobile apps, browser window frame for web/extension, clean architectural card for backend—so cards never look cloned):
   - **01. Dayly** *(Published Mobile App · Productivity)* — Uses all 4 real screenshots (`dayly1` Play Store listing, `dayly2` welcome modal, `dayly3` dark task dashboard, `dayly4` light Activity & Progress + 15-week heatmap). Highlights offline-first React Native + JavaScript + Expo build, recurring tasks, search/filter, voice-based AI task input, notifications, streaks & milestone rewards. Link: **Google Play**.
   - **02. Omegly** *(Full-Stack · Real-Time Communication)* — Uses all 5 real screenshots (`omegly1` landing page, `omegly2` lobby, `omgly3` preference filters modal, `omegly4_c8885d57` searching radar, `omgly4_c6475ef9` active live chat). Highlights React, Vite, Material UI, Node.js, Express.js, Socket.IO, no sign-up anonymous chat, user-to-socket mapping, gender/country/age filters, and connection lifecycle management. Links: **Live Demo (`omegly.in`)** & **GitHub**.
   - **03. Media Downloader Chrome Extension** *(Browser Extension · Manifest V3)* — Uses both real screenshots (`video_downloader_1` full YouTube context featuring Ritik's *Beer With Bugs* video, `video_downloader_2` popup close-up). Accurately notes it detects supported non-DRM media resources where technically and legally permitted using Manifest V3 content scripts, background service workers, and Chrome APIs, styled with Tailwind CSS. Explicitly avoids any claim of bypassing DRM/paywalls. Link: **GitHub only** (per confirmed decision).
   - **04. PharmaPrime** *(Full-Stack · Field Staff Management)* — Uses both real screenshots (`pharmaPrime` splash branding, `pharmaprimeHomeScreen` Admin Panel drawer & dashboard). Highlights React Native, TypeScript, Node.js, Express.js, MongoDB, location-based attendance, leave applications, doctor & chemist visits, product/order management, and Employee/Manager/Admin RBAC. Link: **GitHub**.
   - **05. LinkPod-Server** *(Backend Development)* — No screenshot provided and no public README indexed; presented as a clean, restrained **typographic backend architecture card** with subtle custom geometric SVG diagram (Request → Auth/API Layer → Data Store) explicitly titled as the companion server repository—zero fabricated endpoints or unverified stack claims. Link: **GitHub**.
6. **Experience**: Clean vertical editorial timeline with hairline rules and tabular date labels (no thick colored left stripes):
   - **Freelance Full-Stack Developer** · `Jan 2024 – Present` — Verified CV work: client web & mobile apps, REST APIs & deployment, LinkedIn Chrome extension backend services (auth tokens & APIs), education video-subscription platform with third-party payment gateway for a YouTuber client, and React Native + Node.js employee management app.
   - **UVB Digital — Full-Stack Developer Intern** · `Aug 2023 – Oct 2023` — Verified CV work: music application prototype using React Native and Node.js, contributing to mobile development and backend integration.
7. **Achievements & Certifications**: Clean 3-column editorial highlight row adjacent to Experience/Education:
   - **457+ LeetCode Problems Solved** — Arrays, strings, trees, graphs, recursion & dynamic programming (direct link to `leetcode.com/u/ritikraj07/`).
   - **Full Stack Web Development Certificate** — Masai School.
   - **3× Collaborative Project Winner** — Won three team engineering projects at Masai School.
   - *(Includes clean Education summary strip right below or integrated cleanly: MCA at University of Delhi `2025–2027 Expected` & BCA at Purnea University `2021–2024`.)*
8. **Contact (`Have an idea? Let's build something.`)**: Balanced 2-column layout. Left: direct email (`ritikra3rrr@gmail.com`) with one-click **Copy Email** button (with instant confirmation), location (`Delhi, India`), and clean links to **GitHub**, **LinkedIn**, and **YouTube (`@beer-with-bugs`)**. Right: validated Contact Form (Name, Email, Message) with clear inline helper copy stating it prepares and opens a pre-filled email in the visitor's mail client via `mailto:` (plus an option to copy the drafted message if no mail client is configured).
9. **Footer**: Minimal single-row/compact footer with `Ritik Raj` wordmark, short tagline (*"Building digital experiences. Solving real problems."*), social links, dynamic copyright year, and smooth **Back to top** button.

### 3D Hero Implementation Concept

A **procedural geometric "Kinetic Developer Core" sculpture** built as a composite multi-part 3D group inside a dedicated lazy-loaded canvas in the Hero's right column:
- **Composite Multi-Part Silhouette (No Single Primitives)**:
  1. *Primary Core*: Faceted chamfered architectural icosahedral/polyhedral lattice in dark brushed anodized titanium (`metalness: 0.9`, `roughness: 0.25`) reflecting a procedural studio `RoomEnvironment`.
  2. *Secondary Nested Rings*: Two precision-machined concentric gimbal/orbital rings (`TorusGeometry` with subtle bevel collars & connector nodes) counter-rotating slowly along offset axes—one tinted cool electric violet (`#8B5CF6`), one tinted crisp electric blue (`#3B82F6`).
  3. *Transmissive Inner Prism*: Soft refractive/faceted crystal core (uses smooth translucent physical material fallback on software WebGL so rendering stays silky and sharp on every device).
  4. *Instanced Orbital Nodes*: ~80 subtle glowing micro-node particles managed via a single `InstancedMesh` (halved count on narrow mobile screens) orbiting calmly in layered depth planes.
- **Lighting & Theme Reactivity**: Balanced 3-point studio lighting (warm-white directional key, cool blue hemisphere fill, violet-blue rim backlight) plus subtle studio environment reflections (`RoomEnvironment` via `PMREMGenerator`). Dynamically shifts backdrop tint, key/rim intensities, and material sheen when the user switches between Dark and Light mode.
- **Interaction & Motion**: Smooth exponential mouse parallax tilt + gentle idle floating drift using `THREE.MathUtils.damp` (zero snapping, zero per-frame garbage collection).
- **Performance & Graceful Fallback**:
  - Code-split with `React.lazy` + `Suspense` so the hero headline renders immediately with zero layout shift.
  - Detects software WebGL (`SwiftShader`, `llvmpipe`, etc.) from the GPU renderer string to reduce pixel ratio/shadow cost and pace frames properly without altering visual fidelity.
  - Attaches `webglcontextlost` / `webglcontextrestored` handlers.
  - Automatically renders an elegant, theme-aware **static geometric SVG/CSS sculpture fallback** when WebGL is unavailable or when `prefers-reduced-motion: reduce` is enabled.
  - Pauses rendering when scrolled out of view (`IntersectionObserver`) to minimize GPU usage.

### Interactive Feedback & Motion Plan

- **Framer Motion** (wrapped in `<MotionConfig reducedMotion="user">`):
  - Subtle hero entrance choreography (compositor-only `transform` + `opacity`, immediate DOM availability so nothing hides behind slow reveals).
  - Scroll-triggered staggered section reveals (`viewport={{ once: true, amount: "some" }}`).
  - Shared-element `layoutId` underline indicator for navigation active section and project category filter tabs.
  - Smooth `AnimatePresence` transitions for the fullscreen screenshot lightbox modal, mobile navigation menu, copy-email toast, and filtered project list.
  - Crisp button hover/press feedback settling within `150–200ms`.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Real Screenshots & Honest Missing-Asset Handling**
  - *Chosen Approach*: Embed all 14 real uploaded screenshots via their direct local paths (`/assets/aistudio/...`) inside aspect-appropriate device frames (phone portrait frames for Dayly/PharmaPrime, desktop browser frames for Omegly/Extension) and render an honest typographic architecture card for LinkPod-Server.
  - *Why*: Recruiters immediately recognize fabricated mockups; authentic UI captures of shipped apps establish real engineering credibility.
  - *Alternatives Considered*: Generating synthetic mockup images—rejected because it would violate the rule against fabricating application screenshots.

- **Decision 2: Three.js / React Three Fiber with Dual-Path Resilience**
  - *Chosen Approach*: Implement the hero 3D scene using Three.js + React Three Fiber + Drei with lazy loading, viewport pause, software-WebGL guard, `RoomEnvironment`, and a static SVG fallback for reduced motion or missing WebGL.
  - *Why*: Meets the requested tech stack while guaranteeing fast first paint, zero runtime crashes on laptops/headless environments, and crisp visual parity across Dark and Light themes.
  - *Alternatives Considered*: Adding 3D scenes to every section—rejected to protect GPU battery life and preserve editorial focus.

- **Decision 3: Tailwind v4 Semantic Dual-Theme Tokens**
  - *Chosen Approach*: Use `@custom-variant dark (&:where(.dark, .dark *));` plus paired CSS variables initialized synchronously before React mount (defaulting to Dark mode, respecting `localStorage`).
  - *Why*: Prevents flash-of-wrong-theme and guarantees WCAG AA contrast in both Light and Dark modes without fragile `!important` CSS overrides.

- **Decision 4: Honest Client-Side Contact Workflow**
  - *Chosen Approach*: Validated contact form that composes a structured `mailto:` URI (with inline message preview/copy fallback) plus one-click email copy button and toast confirmation.
  - *Why*: Avoids misleading "Message Sent!" stubs when no email backend exists, while remaining genuinely useful and zero-friction for recruiters.

---

## 4. Technical Architecture & Data Strategy

### System & Component Architecture

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         Root Application                             │
│   ThemeProvider (dark default / localStorage) + MotionConfig         │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐      ┌─────────────────┐     ┌────────────────────┐
│ Sticky Navbar │      │ Main Page Flow  │     │ Overlays & Modals  │
│ • Wordmark    │      │                 │     │ • Screenshot       │
│ • Active Links│      │ ┌─────────────┐ │     │   Lightbox Modal   │
│ • ThemeToggle │      │ │ Hero Split  │ │     │ • Mobile Nav Drawer│
│ • Mobile Menu │      │ │  + Lazy 3D  │ │     │ • Copy-Email Toast │
└───────────────┘      │ │  Canvas/SVG │ │     └────────────────────┘
                       │ └─────────────┘ │
                       │ • About + Photo │     ┌────────────────────┐
                       │ • Skills Filter │◄────┤ Centralized Data   │
                       │ • Project Grid  │     │ • Profile & Social │
                       │ • Experience    │     │ • Verified Skills  │
                       │ • Achievements  │     │ • Projects & Media │
                       │ • Contact Form  │     │ • Experience & Edu │
                       │ • Minimal Footer│     └────────────────────┘
                       └─────────────────┘
```

### Data Model & State

- **Centralized Portfolio Data Store** (single typed TypeScript source):
  - `Profile`: Name, title, tagline, verified bio paragraphs, location (`Delhi, India`), email (`ritikra3rrr@gmail.com`), portrait asset path, social links (`GitHub`, `LinkedIn`, `YouTube`, `LeetCode`).
  - `SkillCategory[]`: Typed category ID, display label, curated verified skill items, brief one-line focus note.
  - `Project[]`: ID, index (`01`–`05`), title, category (`mobile` | `fullstack` | `extension` | `backend`), frame type (`phone` | `browser` | `architecture`), concise summary, verified stack array, key highlights, accurate links (`live`, `github`, `playStore`), and array of real screenshot objects (`src`, `alt`, `caption`, `theme?`).
  - `ExperienceItem[]`: Organization, role title, verified date range, concise CV-backed bullet points, core technologies.
  - `Achievement[]` & `EducationItem[]`: Verified DSA metrics (`457+ LeetCode` + URL), Masai School credentials, University of Delhi MCA (`2025–2027 Expected`), Purnea University BCA (`2021–2024`).
- **Client UI State** (React hooks + `localStorage`):
  - `theme`: `'dark' | 'light'` (persisted in `localStorage`, defaults to `'dark'`).
  - `activeSection`: Tracked via `IntersectionObserver` for sticky navigation underline.
  - `activeSkillCategory`: Active tab filter for skills grid.
  - `activeProjectFilter`: `'all' | 'mobile' | 'fullstack' | 'extension' | 'backend'`.
  - `lightboxState`: `{ projectId, imageIndex } | null` for fullscreen screenshot viewer with keyboard controls.
  - `activePreviewIndex`: Per-project selected thumbnail index so visitors can cycle screens inline *or* open fullscreen.
  - `contactForm`: Controlled fields (`name`, `email`, `message`), field-level validation errors, draft-copied feedback, and `mailto:` launcher.
  - `toast`: Transient accessible notification for copied email/message confirmation.

### Interactive Component & State Mapping

- **Theme Toggle** → Flips `theme`, updates `document.documentElement.classList` (`.dark`), persists in `localStorage`, triggers smooth color transition + updates 3D scene lighting polarity.
- **Sticky Navigation** → Smooth-scrolls to section anchors; highlights active section via shared-element underline; collapses into accessible animated drawer on mobile.
- **3D Hero Viewport** → Lazy mounts Three.js/R3F canvas inside isolated wrapper; tracks pointer for smooth damped tilt; pauses via `IntersectionObserver` when scrolled offscreen; renders static theme-aware geometric fallback if reduced motion is active or WebGL fails.
- **Skills Tabs** → Switches/filters skill categories smoothly with zero layout jumping.
- **Project Filters & Screenshot Gallery** → Filters project showcase cards smoothly; inline thumbnail clicks swap the active device frame preview; clicking the framed screenshot opens the fullscreen Lightbox modal with arrow/Esc navigation and caption display.
- **Contact Form & Copy Button** → Inline validation prevents empty/malformed emails; submit constructs an encoded `mailto:ritikra3rrr@gmail.com` link and opens it with a clear helper notice plus a one-click copy-message fallback; Copy Email button writes to Clipboard API with fallback textarea copy and displays an accessible toast.

### Responsive, SEO & Performance Strategy

- **Responsive Breakpoints**: Fluid layouts verified across desktop (`1440px`), laptop (`1280px`), tablet (`768px`), and mobile (`390px`). Touch targets `≥ 44px` on mobile, simplified orbital particle count in 3D scene on narrow screens, zero horizontal overflow.
- **SEO & Metadata**: Set `<title>` (`Ritik Raj | Software Developer & Full-Stack Developer`), meta description, Open Graph & Twitter card tags in `index.html`, semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), strict heading hierarchy (`h1` once in Hero), and custom minimalist inline geometric favicon (`RR` monogram).
- **Performance**: Lazy-load the 3D scene chunk (`React.lazy` + `Suspense`), `loading="lazy"` on below-the-fold project screenshots (eager on Hero portrait if visible, smooth fade-in on load), compositor-only animations (`transform`/`opacity`), zero external broken image URLs, and clean TypeScript compilation + lint verification.

### Execution Roadmap (After Your Approval)

1. Install required packages (`framer-motion`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`) in one batched install and update `index.html` SEO + favicon + Google Fonts (`Outfit`, `DM Sans`, `JetBrains Mono`) and `src/index.css` dual-theme design tokens.
2. Create centralized typed portfolio data containing every verified CV detail, social link, and all 14 local screenshot paths.
3. Build the interactive lazy-loaded 3D hero scene (composite geometry, `RoomEnvironment`, `InstancedMesh` particles, software-WebGL guard, theme reactivity, and SVG fallback) plus Navbar, Hero, and About sections.
4. Build Skills, Featured Projects showcase (with tailored device frames + fullscreen screenshot Lightbox), Experience timeline, Achievements & Education, Contact form with copy/mailto flow, and Footer.
5. Verify TypeScript build and lint, visually inspect both Dark and Light themes across desktop and mobile viewports (confirming every real screenshot loads, 3D renders cleanly, and every interaction works with zero console errors).
