import type { Project, ProjectCategory } from "@/lib/types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Software & Audio DSP",
  "Industrial Sales & CRM",
  "AI & System Design",
  "Creative Systems",
  "Engineering & Hardware",
  "Business & Product",
];

export const PROJECTS: Project[] = [
  {
    id: "PRJ-01",
    slug: "pixel-story-engine",
    title: "Pixel Story Engine",
    shortDescription:
      "Modular Python production system converting structured scene specs, registered assets, animation primitives, and audio into validated pixel-art video.",
    domain: "Software Engineering / Creative Production",
    category: "Creative Systems",
    status: "Implemented & Tested",
    statusDetail: "Implemented and tested in project history (20 pytest checks passed)",
    featured: true,
    role: "Independent Project",
    overview:
      "A modular Python-based video production engine designed to transform structured JSON scene descriptions, hashed asset registries, integer-snapped animation instructions, and synchronized audio into rendered 480p landscape and portrait pixel-art videos.",
    problem:
      "Pixel-art video production involves multiple tightly coupled stages—asset management, scene composition, animation, audio synchronization, rendering, and quality control. Ad hoc workflows frequently cause visual drift, asset duplication, and fragile revisions.",
    objective:
      "Create a repeatable, deterministic production pipeline with modular Python packages, explicit JSON data contracts, reversible patching, and automated quality gates at every stage.",
    approach: [
      "Separate deterministic local Python execution from high-level creative direction.",
      "Enforce strict JSON Schema validation and asset hashing before rendering.",
      "Support independent 16:9 landscape and 9:16 portrait compositions from shared scene IDs rather than cropping.",
      "Implement annotation-to-patch editing with conflict detection, pixel diffs, approval, and rollback.",
    ],
    architecture: [
      "resolution.py — Approved 480p resolution profiles (landscape 854×480 and portrait 480×854 with exact 2× nearest-neighbor scaling).",
      "assets.py — Asset registry with metadata, content hashing, duplicate detection, and usage tracking without auto-deletion.",
      "scene_editor.py & patch_engine.py — Targeted scene edits, blockout previews, conflict-checked patches, and rollback store.",
      "animatic.py, compositor.py, audio_engine.py & renderer.py — Timeline validation, integer-snapped animation, H.264/AAC FFmpeg rendering, and ffprobe checks.",
      "qc.py & optimization.py — Automated visual, audio, and timeline QC gates plus context routing and dependency graphs.",
    ],
    implementation: [
      "Built as the pixel_story_engine Python package covering resolution, asset management, scene editing, patching, animatics, rendering, QC, and optimization.",
      "Uses JSON Schema for contract validation, Pillow for deterministic pixel compositing, FFmpeg for H.264/AAC export, and Pytest for automated verification.",
    ],
    evidence: [
      "Documented test suite run in project history: 20 tests passed in 3.37 seconds.",
      "Documented end-to-end demo outputs: Landscape (854 × 480, 30 FPS, QC Gate PASS) and Portrait (480 × 854, 30 FPS, QC Gate PASS).",
      "Generated animatic previews, blockout frames, and patch diff previews.",
    ],
    limitations: [
      "Built as a personal production-engine system rather than a commercial GUI video editor.",
      "Public repository and sample media files are not yet published on this portfolio.",
    ],
    nextSteps: [
      "Attach verified sample MP4 clips, blockout stills, and test report excerpts.",
      "Expand reusable scene templates for technical and educational explainers.",
    ],
    technologies: ["Python", "Pillow", "FFmpeg", "JSON Schema", "Pytest"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-09",
    slug: "music-analyzer",
    title: "Music Analyzer (Audio DSP Engine)",
    shortDescription:
      "Lightweight local Python DSP CLI & library extracting tempo/beat grids, musical key (Camelot & relative key), and monophonic bass lines to JSON and DAW-ready MIDI.",
    domain: "Software Engineering / Audio DSP",
    category: "Software & Audio DSP",
    status: "Implemented & Tested",
    statusDetail: "Implemented & verified (4/4 synthetic multi-instrument accuracy tests passed)",
    featured: true,
    role: "Independent Project",
    overview:
      "A modular Python command-line utility and digital signal processing (DSP) library (music_analyzer) that analyzes audio recordings (MP3, WAV, FLAC, M4A, OGG, AIFF) to extract beat/tempo grids, musical key, and bass lines—exporting structured terminal reports, JSON, and multi-track MIDI files ready for DAW import.",
    problem:
      "Extracting beat grids, musical keys, and bass progressions from full-band recordings manually is time-consuming, while deep-learning stem separation tools require heavy model downloads and high compute overhead for quick local workflows.",
    objective:
      "Design a fast, deterministic, zero-model-download Python DSP pipeline that handles real multi-instrument mixes accurately and exports directly to JSON and MIDI.",
    approach: [
      "Use Harmonic-Percussive Source Separation (HPSS) so kick drums do not corrupt harmonic key and bass pitch tracking.",
      "Switch from raw Chroma CQT to Chroma CENS (with automatic A4 tuning estimation) so loud bass fundamentals do not mask chord thirds and sixths.",
      "Isolate bass fundamentals using a zero-phase 4th-order Butterworth bandpass filter (36–260 Hz) followed by pYIN pitch estimation and contiguous voiced median smoothing.",
      "Validate end-to-end accuracy against synthesized full-band multi-track mixes (drums + chords + bass) with known ground truth.",
    ],
    architecture: [
      "audio_io.py — Multi-format audio loader with automatic FFmpeg decoding fallback, normalization, and HPSS.",
      "beat_detector.py — BPM, median inter-beat interval, tempo stability, beat timestamps, and downbeat estimation with drumless fallback.",
      "key_detector.py — Tuning calibration + Chroma CENS + combined Krumhansl-Schmuckler & Temperley profiles, outputting Camelot code, relative key, and top 3 candidates.",
      "bass_detector.py — Zero-phase Butterworth bandpass, pYIN (frame_length=4096), note segmentation, bar progression summaries, and optional beat-grid quantization (1/4, 1/8, 1/16).",
      "exporters.py & __main__.py — Formatted terminal report, JSON serializer, and multi-track MIDI (.mid) generator (tempo map, beat click track, monophonic bass track).",
    ],
    implementation: [
      "Implemented in Python 3.12 with isolated virtual environment, typed dataclasses (models.py), and modular CLI entry points (analyze.py and python -m music_analyzer).",
      "Includes defensive guards for silent audio, drumless tracks, and edge-case frame lengths.",
    ],
    evidence: [
      "Pytest accuracy suite (tests/test_analyzer.py) passed: 4 passed in 2.65 seconds.",
      "Verified full-band C Major 120 BPM mix: detected C Major (Camelot 8B, 84.2% score), 97.7% beat stability, and 8/8 bass notes (C2 → G1 → A1 → F1).",
      "Verified full-band A Minor 100 BPM mix (A Minor / 8A), silent-audio edge case, and CLI end-to-end execution with --quantize 16.",
    ],
    limitations: [
      "Pure DSP filtering can still face pitch ambiguity on mixes with heavy sub-bass kick overlap or polyphonic bass chords compared to neural stem separation.",
    ],
    nextSteps: [
      "Add an optional neural stem-separation CLI flag (e.g., Demucs) for dense full-band mixes.",
      "Add optional visual beat-grid and piano-roll PNG diagnostic plots.",
    ],
    technologies: ["Python", "NumPy", "SciPy", "librosa", "soundfile", "mido", "FFmpeg", "Pytest"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-10",
    slug: "js-senior-mentor-lab",
    title: "JS Senior Mentor Lab",
    shortDescription:
      "Interactive JavaScript learning app featuring step-by-step heap memory visualization, an in-browser code sandbox, and Google Gemini AI conceptual quiz grading.",
    domain: "Software Engineering / AI & Education",
    category: "AI & System Design",
    status: "Implemented",
    statusDetail: "Zero-dependency Node.js server & interactive frontend implemented and verified locally",
    featured: true,
    role: "Independent Project",
    overview:
      "A local interactive web development learning application (js-learning-lab) built around a 6-phase JavaScript & Sales Dashboard roadmap. It replaces confusing code one-liners with explicit step-by-step variable transformations, visual memory reference diagrams, a live JS sandbox, and Gemini-powered conceptual grading.",
    problem:
      "Introductory programming tutorials frequently rely on dense inline substitutions that hide how variables, object references, and array methods behave in memory. Standard multiple-choice quizzes also fail to verify whether a learner actually understands the underlying mental model.",
    objective:
      "Build a lightweight, zero-dependency local learning lab where beginners can trace heap memory references step by step, run safe vs unsafe code side by side, and receive structured AI mentor feedback on written explanations.",
    approach: [
      "Enforce explicit intermediate variables and immutable item construction in all teaching examples.",
      "Pair every conceptual lesson with a step-by-step interactive memory simulator showing Stack variables and Heap addresses (#A1 vs #B1).",
      "Combine multiple-choice selection with mandatory free-text reasoning graded via the Google Gemini REST API.",
    ],
    architecture: [
      "server.js — Zero-dependency Node.js HTTP server serving static assets, auto-loading GEMINI_API_KEY from .env, and routing /api/status, /api/grade, and /api/ask.",
      "public/lessons-data.js — Structured 6-phase roadmap (Phase 01 JavaScript Fundamentals through Phase 06 Testing & Deployment) with full interactive lesson data for Lessons 03.10–03.14.",
      "public/app.js & styles.css — Roadmap sidebar with localStorage progress persistence, memory step simulator, runnable JS sandbox, model selector, and Gemini mentor chat.",
    ],
    implementation: [
      "Implemented using pure Node.js standard library on the backend and vanilla HTML5/CSS3/JS on the frontend with zero npm dependencies.",
      "Supports selectable Gemini models (e.g., gemini-2.5-flash) and custom API key overrides in the UI settings drawer.",
    ],
    evidence: [
      "Syntax validation (node --check) passed across server.js, lessons-data.js, and app.js.",
      "Local server verified running on http://localhost:3456 with automatic .env Gemini API key detection.",
    ],
    limitations: [
      "Designed as a single-user local study environment; does not include authentication, cloud sync, or multi-user persistence.",
      "Interactive lesson content is authored for Phase 01 (Lessons 03.10–03.14), while Phases 02–06 are currently roadmap placeholders.",
    ],
    nextSteps: [
      "Author remaining interactive lessons for Phases 02–06 (Functions, HTML/CSS, DOM Manipulation, Sales Dashboard, and Deployment).",
    ],
    technologies: ["Node.js", "JavaScript", "HTML5", "CSS3", "Google Gemini API"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-11",
    slug: "procedural-film-studio",
    title: "Procedural Short-Film Studio",
    shortDescription:
      "Code-generated animated short films—including Urban Sketch Pen & Wash and 2D Pixel RPG chronicles—with custom Python/Canvas renderers, synthesized audio, and ffprobe QC.",
    domain: "Creative Systems / Software & AI",
    category: "Creative Systems",
    status: "Implemented & Tested",
    statusDetail: "Full 60s 1080×1920 @ 30 FPS film rendered, -14 LUFS mastered, and QC-verified",
    featured: true,
    role: "Independent Project",
    overview:
      "A code-driven short-film production workflow building complete animated short films—visual rendering engines, camera paths, procedural soundtracks, and mastered MP4 exports—purely in Python and JavaScript without stock footage or black-box image-to-video generation.",
    problem:
      "Generative video tools often break frame-exact timing, character continuity, margin typography, and repeatable revisions across multi-scene narratives.",
    objective:
      "Produce deterministic, style-faithful short films governed by explicit treatment and timing specifications, procedural rendering code, synchronized audio synthesis, and verifiable technical QC.",
    approach: [
      "Author formal TREATMENT.md and SCENE_SPEC.md documents defining exact frame ranges, camera choreography, and color/wash transitions before writing render code.",
      "Build custom deterministic drawing engines for each visual style (cold-press watercolor paper & wobbling sepia fineliner for Urban Sketch; 2D pixel sprites & RPG dialog boxes for historical chronicles).",
      "Synthesize original score and environmental foley in Python and master final audio to -14 LUFS.",
      "Inspect keyframe contact sheets and run ffprobe stream verification before marking delivery complete.",
    ],
    architecture: [
      "TIME WILL TELL (Urban Sketch · Pen & Wash): sketch_engine.py, scenes.py, render_video.py (parallel frame renderer), compose_mix.py (72 BPM lo-fi jazz + ambience), and build.sh.",
      "Sejarah Purwokerto (2D Pixel RPG Chronicle): HTML5 Canvas / JavaScript scene choreography, mix.py (8-bit/16-bit atmospheric pentatonic score + VO mix), and SRT subtitle export.",
    ],
    implementation: [
      "Implemented silhouette reserve masking and L-mode alpha compositing for frayed paper edges in TIME WILL TELL, pairing 12 FPS character boil with smooth 30 FPS camera moves.",
      "Automated one-command rebuild pipelines (build.sh) exporting stills, contact sheets, audio stems, and final muxed MP4.",
    ],
    evidence: [
      "TIME WILL TELL (time-will-tell.mp4) verified via ffprobe: H.264 (avc1, yuv420p), 1080 × 1920 (9:16), 30 FPS, exact 1,800 frames (60.000 s), 54.7 MB.",
      "Audio verified: AAC-LC 48000 Hz stereo mastered with FFmpeg loudnorm (I=-14, TP=-1.2, LRA=7).",
      "Visual QC contact sheet inspected and documented in QC_REPORT.md.",
    ],
    limitations: [
      "Writing custom procedural geometry and motion code per story increases upfront authoring effort compared to template editors.",
      "Rendered MP4s and contact sheets are currently stored locally and not yet hosted on the web.",
    ],
    nextSteps: [
      "Extract shared procedural drawing and audio synthesis primitives into reusable modules.",
      "Publish compressed web previews and storyboard stills to this portfolio.",
    ],
    technologies: ["Python", "Pillow", "NumPy", "JavaScript", "HTML5 Canvas", "Three.js", "FFmpeg"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-02",
    slug: "personal-sales-crm",
    title: "Personal Technical Sales CRM",
    shortDescription:
      "Full-stack Next.js 15 B2B industrial CRM tailored to technical sales engineering—featuring a 7-stage drag-and-drop Kanban pipeline, executive KPIs, cost-margin quotation PDF generator, and AI Win Insights.",
    domain: "Industrial Sales / Software",
    category: "Industrial Sales & CRM",
    status: "Implemented & Tested",
    statusDetail:
      "Implemented in Next.js 15 App Router & verified locally (18/18 routes compiled; Dashboard, Kanban, Quotations, and Companies browser-tested with zero console errors)",
    featured: true,
    role: "Independent Project",
    overview:
      "An ICM-structured B2B industrial sales CRM (TECH SALES CRM) built specifically for technical sales engineering across industrial machinery, CNC, automation, and metrology. It unifies executive pipeline analytics, a 7-stage drag-and-drop Kanban board, 10-field engineering requirement sheets, industrial account directories, and a Cost → Margin % → Selling Price quotation calculator with PDF export.",
    problem:
      "Industrial B2B machinery and spare-parts sales involve long cycles, multiple engineering and procurement stakeholders, detailed technical specifications, quotation margin calculations, and follow-up actions often scattered across disconnected spreadsheets and emails.",
    objective:
      "Build a modular, future-proof technical sales CRM with clean separation of domain logic, repository persistence, and UI modules so it runs smoothly locally today and upgrades cleanly to a managed database and LLM provider for production.",
    approach: [
      "Structure the workspace using Interpretable Context Methodology (00_PRODUCT through 99_CHANGELOG) alongside a strictly layered Next.js App Router codebase.",
      "Model the full industrial B2B workflow across 7 explicit stages: Lead → Qualified → Technical Discussion → Quotation → Negotiation → Won / Lost.",
      "Decouple storage behind a Repository Pattern (src/repositories/*) so local JSON persistence can be swapped to PostgreSQL, Supabase, or MongoDB with zero UI changes.",
      "Isolate AI advisory endpoints behind src/core/ai-engine.js so rule-based Win Insights and technical advice can be upgraded to Gemini or OpenAI SDK calls without changing API contracts.",
    ],
    architecture: [
      "Layered src/ architecture: config/ (stages, roles, nav), core/ (calculators, formatters, ai-engine), repositories/ (Repository Pattern over json-driver.js), services/ (HTTP client & jsPDF export), features/ (domain modules), and thin Next.js App Router pages + 16 /api/* route handlers.",
      "Executive Dashboard (/): KPI cards (Open Opportunities, Follow-Ups Due, Quotation Value, Conversion Rate), Recharts Pipeline-by-Stage chart, Overdue Follow-Up priorities, and AI Win Insights.",
      "Opportunities (/opportunities & /opportunities/[id]): 7-stage drag-and-drop Kanban board, 10-field engineering technical requirement sheet, drawing attachments, and chronological activity timeline.",
      "Companies (/companies & /companies/[id]) & Contacts (/contacts): Industrial account cards with installed machines/equipment tags, linked stakeholders (Decision Makers, Technical Contacts, Influencers), and global search.",
      "Quotations (/quotations): Cost → Margin % → Selling Price calculator, jsPDF quotation download, and email dispatch logging.",
    ],
    implementation: [
      "Built with Next.js 15 (App Router), React 19, Tailwind CSS, Recharts, jsPDF, and Lucide React.",
      "Implements 5 primary views, 2 detail routes, and 16 REST API endpoints covering companies, contacts, opportunities, activities, quotations, dashboard stats, global search, and AI advisors.",
    ],
    evidence: [
      "Production build (next build) passed cleanly in 1.24s across all 18 routes with zero webpack, type, or lint errors.",
      "Verified live in browser at 1440×900 across Dashboard (/), 7-stage Opportunities Kanban (/opportunities), Quotations (/quotations), and Companies (/companies) with HTTP 200 and zero console errors.",
      "Four real UI screenshots captured directly from the running production build are embedded above.",
    ],
    limitations: [
      "Currently uses local file persistence (data/db.json via json-driver.js); requires swapping src/repositories/ to a managed database (e.g., Supabase Postgres, Neon, or MongoDB) before deploying to ephemeral serverless hosting.",
      "Public GitHub repository and hosted live demo URL are not yet published; verified links will be added once the repository is published.",
    ],
    nextSteps: [
      "Publish tech-sales-crm to its own GitHub repository and attach the verified repository link.",
      "Swap the JSON repository driver to a managed Postgres/Supabase backend and deploy a live demo.",
      "Connect src/core/ai-engine.js to the Google Gemini API for live opportunity and technical-solution recommendations.",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Recharts",
      "jsPDF",
      "Lucide React",
      "REST API",
      "Repository Pattern",
    ],
    links: [],
    images: [
      {
        src: "/images/projects/tech-sales-crm/dashboard.png",
        alt: "TECH SALES CRM Executive Dashboard showing KPI cards, Pipeline by Stage bar chart, overdue follow-up priorities, and Win Insights",
        caption: "Executive Dashboard — KPIs, Pipeline by Stage chart, Overdue Priorities & Win Insights",
      },
      {
        src: "/images/projects/tech-sales-crm/opportunities.png",
        alt: "TECH SALES CRM 7-stage drag-and-drop Kanban pipeline board with industrial machinery opportunities",
        caption: "Opportunities — 7-Stage Drag-and-Drop Industrial Sales Kanban Pipeline",
      },
      {
        src: "/images/projects/tech-sales-crm/quotations.png",
        alt: "TECH SALES CRM Quotations table with Cost, Selling Price, Margin percentage, PDF export, and email dispatch actions",
        caption: "Quotations — Cost → Margin % → Selling Price Calculator & PDF Export",
      },
      {
        src: "/images/projects/tech-sales-crm/companies.png",
        alt: "TECH SALES CRM Industrial Companies directory displaying customer accounts and installed machine tags",
        caption: "Companies — Industrial Account Directory with Installed Equipment Tags",
      },
    ],
  },
  {
    id: "PRJ-03",
    slug: "ai-agent-workflow",
    title: "AI Agent Development Workflow",
    shortDescription:
      "Structured context-engineering methodology (ICM) enabling AI coding agents to operate reliably from explicit specs, scoped context files, and validation checklists.",
    domain: "AI / Software Development",
    category: "AI & System Design",
    status: "Exploration",
    statusDetail: "Workflow design & Interpretable Context Methodology (ICM) exploration",
    featured: true,
    role: "Independent Exploration",
    overview:
      "An ongoing system-design exploration into structured development workflows where AI agents operate from explicit Markdown specifications, domain-scoped CONTEXT.md files, task definitions, and verifiable completion checklists.",
    problem:
      "AI-assisted software development frequently suffers from context drift, inconsistent architectural decisions, hallucinated details, or premature completion claims when workspace state and acceptance criteria are implicit.",
    objective:
      "Improve agent execution reliability and auditability by organizing projects as filesystem-driven, interpretable context workspaces with explicit integrity rules.",
    approach: [
      "Structure workspaces into numbered domain folders (Brand, Content, Projects, Design, Implementation, Validation, Deployment).",
      "Place concise CONTEXT.md orientation files in each directory to enable progressive disclosure.",
      "Separate verified facts from unconfirmed items using explicit validation checklists.",
      "Require actual build/test command outputs before reporting completion.",
    ],
    architecture: [
      "Root AGENTS.md contract defining rules, status labels, and definition of done.",
      "Domain-scoped CONTEXT.md files serving as navigable routing nodes.",
      "Validation and deployment checklists acting as release gates.",
    ],
    implementation: [
      "Applied directly to structure and build this portfolio workspace (pandhega-portfolio-icm) as a live testbed of Interpretable Context Methodology.",
    ],
    evidence: [
      "Complete ICM workspace specification authored and used to drive the architecture and content integrity of this website.",
    ],
    limitations: [
      "Exploratory methodology; effectiveness depends on disciplined documentation maintenance and human verification of critical claims.",
    ],
    nextSteps: [
      "Create reusable ICM workspace templates for software, creative production, and personal automation projects.",
    ],
    technologies: ["Markdown", "Context Engineering", "ICM", "AI Agent Workflows"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-04",
    slug: "native-macos-mod-bridge",
    title: "Native macOS Game Mod Bridge",
    shortDescription:
      "Feasibility and systems-architecture research exploring how Windows ASI-style game mods could be bridged to native Apple Silicon macOS titles.",
    domain: "Software / macOS Systems Research",
    category: "Software & Audio DSP",
    status: "Research",
    statusDetail: "Feasibility & architecture research only — no loader code claimed",
    featured: false,
    role: "Independent Research",
    overview:
      "A technical feasibility and architecture investigation into adapting Windows-oriented game modding patterns (such as ASI-style loaders) for native macOS applications running on Apple Silicon.",
    problem:
      "Most game mods rely on Windows-specific DLLs, executable injection techniques, and loader hooks that are incompatible with native macOS Mach-O binaries, code signing, and Apple Silicon execution constraints.",
    objective:
      "Assess technical viability, OS security boundaries, and potential native plugin/bridge architectures before committing to implementation.",
    approach: [
      "Analyze target macOS application execution environment and binary constraints (case discussed: Crimson Desert native macOS).",
      "Map compatibility gaps between Windows DLL/ASI loaders and macOS dynamic libraries.",
      "Evaluate Rust as a memory-safe candidate for a native extension bridge.",
      "Document security, code-signing, and maintenance risks upfront.",
    ],
    architecture: [
      "Conceptual study of native macOS plugin loading vs Windows ASI loader conventions.",
    ],
    implementation: [
      "Research and architecture planning stage only; no compiled loader or source repository is claimed.",
    ],
    evidence: [
      "Structured feasibility scope and risk analysis documented in workspace.",
    ],
    limitations: [
      "Strict macOS Hardened Runtime, SIP, and code-signing policies impose substantial barriers to third-party binary injection.",
      "No working prototype or runtime verification has been performed.",
    ],
    nextSteps: [
      "Evaluate official modding APIs or sandbox-safe extension hooks if supported by target titles.",
    ],
    technologies: ["macOS", "Apple Silicon", "Rust (Evaluated)", "Systems Architecture"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-05",
    slug: "local-quest",
    title: "Local Quest",
    shortDescription:
      "Curated offline local-commerce experience concept connecting residents and visitors with local cafes and activities via physical discovery cards and QR redemption.",
    domain: "Product / Local Commerce",
    category: "Business & Product",
    status: "Concept",
    statusDetail: "Business concept & unit-economics hypothesis — pilot not yet run",
    featured: false,
    role: "Product & Business Concept",
    overview:
      "A curated offline experience product designed to connect residents and visitors with local businesses and activities through themed physical discovery packages or cards rather than another generic online directory.",
    problem:
      "Local discovery is often fragmented across noisy social media feeds, while small cafes and activity providers struggle to track whether online promotions convert into real foot traffic.",
    objective:
      "Design a low-friction, curated discovery format with trackable partner redemption and testable unit economics in an initial pilot market (Purwokerto).",
    approach: [
      "Package curated cafe, culinary, and local activity cards with partner offers.",
      "Attach unique QR identifiers to standardize redemption tracking and measure partner ROI.",
      "Start with a small-batch local pilot before investing in custom software infrastructure.",
    ],
    architecture: [
      "Revenue hypotheses: paid curated packages, partner redemption commissions, and sponsored placements.",
      "Cost hypotheses: physical card production, distribution points, QR tracking setup, and partner onboarding.",
    ],
    implementation: [
      "Business model hypotheses, risk matrix, and pilot validation criteria documented.",
    ],
    evidence: [
      "Structured business model and risk analysis documented in ICM workspace.",
    ],
    limitations: [
      "Unvalidated concept: customer willingness to pay, partner participation, redemption rates, and physical distribution costs have not yet been tested in market.",
    ],
    nextSteps: [
      "Conduct partner interviews with a small set of Purwokerto cafes/venues.",
      "Run a small-edition pilot to measure actual sales, redemption, and acquisition cost.",
    ],
    technologies: ["Product Strategy", "QR Redemption Flows", "Unit Economics"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-06",
    slug: "macbook-thermal-bridge",
    title: "MacBook Thermal Bridge",
    shortDescription:
      "External conductive heat-transfer engineering exploration investigating a copper thermal bridge and secondary cooling surface for Apple Silicon laptops.",
    domain: "Thermal Engineering / Hardware",
    category: "Engineering & Hardware",
    status: "Exploration",
    statusDetail: "Engineering concept & constraint analysis — no thermal claims made",
    featured: false,
    role: "Mechanical / Thermal Exploration",
    overview:
      "An external thermal-management engineering exploration for Apple Silicon laptops, examining whether localized chassis heat transfer can be assisted via a controlled external copper conductive path and secondary cooling surface.",
    problem:
      "Sustained heavy workloads on compact, thin-chassis laptops can lead to thermal throttling, yet internal hardware modifications carry warranty and reliability risks.",
    objective:
      "Identify key heat-transfer constraints, interface resistance variables, and safety risks (such as condensation and chassis stress) prior to prototyping.",
    approach: [
      "Analyze copper thermal conductivity, contact area, and contact pressure requirements.",
      "Evaluate thermal interface material (TIM) resistance between anodized aluminum chassis and external bridge.",
      "Assess condensation risk if active sub-ambient cooling is considered, and potential impact on internal thermal sensors/balance.",
    ],
    architecture: [
      "Conceptual conductive path: Laptop chassis hotspot → compliant thermal interface → copper bridge geometry → external heat sink / secondary cooling surface.",
    ],
    implementation: [
      "Conceptual engineering constraint mapping only; no physical prototype fabricated yet.",
    ],
    evidence: [
      "Thermal design considerations and risk checklist documented.",
    ],
    limitations: [
      "No verified temperature reduction or sustained-clock improvement is claimed.",
      "Physical prototyping and controlled thermocouple/benchmark measurements are required to validate efficacy.",
    ],
    nextSteps: [
      "Model basic 1D thermal resistance estimates and verify safe passive vs active heat-sink operating bounds.",
    ],
    technologies: ["Thermal Engineering", "Mechanical Design", "Copper Heat Transfer"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-07",
    slug: "ai-creative-production",
    title: "AI-Assisted Creative Production",
    shortDescription:
      "End-to-end 8-stage creative production framework linking briefs, storyboards, visual generation, composition, audio sync, and automated quality control.",
    domain: "Creative Systems / AI",
    category: "Creative Systems",
    status: "In Development",
    statusDetail: "Active workflow development across music, documentary, and educational formats",
    featured: false,
    role: "Independent Workflow Design",
    overview:
      "A structured, repeatable creative production framework for producing music videos, historical documentaries, educational explainers, and visual stories using AI-assisted creative tools alongside deterministic Python/FFmpeg pipelines.",
    problem:
      "Creative AI projects often break down between ideation and final export—producing disconnected assets with inconsistent pacing, audio sync, or visual style.",
    objective:
      "Connect creative direction, narrative structure, storyboarding, asset generation, composition, audio synchronization, and final QC into a disciplined pipeline.",
    approach: [
      "Enforce an 8-stage sequence: Creative Brief → Narrative Structure → Storyboard → Visual Assets → Scene Composition → Animation/Editing → Audio Sync → Render & QC.",
      "Pair AI creative tools with deterministic local engines (such as Pixel Story Engine and FFmpeg) for reproducible final renders.",
    ],
    architecture: [
      "Structured JSON briefs and scene manifests bridging creative ideation and automated rendering.",
    ],
    implementation: [
      "Actively iterated through concrete productions including pixel-art historical documentaries and code-generated short films.",
    ],
    evidence: [
      "Workflow stages formalized and applied across Pixel Story Engine and Procedural Short-Film Studio projects.",
    ],
    limitations: [
      "Manual creative direction and human visual QC remain essential to maintain narrative quality.",
    ],
    nextSteps: [
      "Standardize reusable project templates and automate repetitive audio-visual alignment tasks.",
    ],
    technologies: ["AI Creative Tools", "Python", "FFmpeg", "Structured JSON"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-08",
    slug: "business-model-research",
    title: "Business Model & Product Research",
    shortDescription:
      "Structured commercial exploration evaluating industrial, customized-product, technical-sales consulting, and local-commerce value propositions.",
    domain: "Business / Product Strategy",
    category: "Business & Product",
    status: "Exploration",
    statusDetail: "Commercial hypothesis exploration & opportunity mapping",
    featured: false,
    role: "Independent Research",
    overview:
      "A structured series of commercial explorations analyzing customer value propositions, market assumptions, cost structures, and revenue logic across physical goods, industrial services, and software tools.",
    problem:
      "Building products without interrogating customer willingness to pay, operational cost structures, and competitive moat leads to wasted engineering effort.",
    objective:
      "Identify business models where mechanical engineering knowledge, technical sales experience, and software/system-building skills create a durable practical advantage.",
    approach: [
      "Evaluate diverse candidate verticals using consistent value-proposition, cost-structure, and risk lenses.",
      "Document assumptions explicitly so ideas can be tested via customer discovery before heavy investment.",
    ],
    architecture: [
      "Verticals explored: coconut coir pith supply/product model, high-value low-volume customized products, technical sales consulting, personal sales CRM productization, and curated local commerce.",
    ],
    implementation: [
      "Research notes and structured opportunity comparisons maintained in workspace.",
    ],
    evidence: [
      "Documented comparative exploration notes across five candidate business models.",
    ],
    limitations: [
      "Exploratory stage; no commercial revenue or validated customer traction is claimed.",
    ],
    nextSteps: [
      "Select the highest-conviction opportunity for structured customer discovery and small-scale prototype testing.",
    ],
    technologies: ["Business Modeling", "Market Analysis", "Technical Sales Strategy"],
    links: [],
    images: [],
  },
  {
    id: "PRJ-12",
    slug: "gedee-weiler-lathe-cut-research",
    title: "Maximum Depth of Cut Research — Gedee Weiler MLZ-250G Lathe",
    shortDescription:
      "Manufacturing technology final assignment investigating maximum depth-of-cut capabilities on the Gedee Weiler MLZ-250G precision lathe at Politeknik ATMI Surakarta.",
    domain: "Mechanical Engineering / Machining Research",
    category: "Engineering & Hardware",
    status: "Research",
    statusDetail: "Completed academic final assignment at Politeknik ATMI Surakarta (Nov 2018 – Oct 2019)",
    featured: false,
    role: "Student Researcher (Final Assignment)",
    overview:
      "Final assignment in Industrial Mechanical Technology at Politeknik ATMI Surakarta evaluating the practical maximum depth-of-cut capabilities and machining limits of the Gedee Weiler MLZ-250G lathe machine.",
    problem:
      "Determining safe, repeatable maximum cutting depths on precision workshop lathes requires empirical testing beyond nominal catalog ratings to balance material removal rate, machine rigidity, tool life, and surface quality.",
    objective:
      "Establish documented empirical limits for depth of cut on the Gedee Weiler MLZ-250G lathe through structured workshop testing and analytical evaluation.",
    approach: [
      "Define controlled turning test parameters (spindle speed, feed rate, cutting tool geometry, and incremental depth of cut).",
      "Execute physical machining trials on the Gedee Weiler MLZ-250G lathe and observe vibration, chip formation, and machine load limits.",
      "Analyze test measurements to summarize practical maximum cutting capabilities for workshop reference.",
    ],
    architecture: [
      "Experimental turning test matrix on Gedee Weiler MLZ-250G precision lathe.",
    ],
    implementation: [
      "Completed as the Diploma III final assignment in Manufacturing Technology (Nov 2018 – Oct 2019).",
    ],
    evidence: [
      "Listed as completed final assignment project on verified LinkedIn profile (Politeknik ATMI Surakarta).",
    ],
    limitations: [
      "Original thesis PDF and raw measurement tables are not yet uploaded to this web portfolio.",
    ],
    nextSteps: [
      "Archive summary charts or excerpts from the final report if digitized.",
    ],
    technologies: ["Lathe Machining", "Gedee Weiler MLZ-250G", "Manufacturing Technology", "Analytical Testing"],
    links: [],
    images: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  const sameCategory = PROJECTS.filter(
    (p) => p.slug !== current.slug && p.category === current.category
  );
  const others = PROJECTS.filter(
    (p) => p.slug !== current.slug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
