# AGENTS.md — Portfolio Website

## Project
Personal portfolio website for Pandhega Gesahirganov.

## Objective
Build a professional, evidence-based portfolio presenting the intersection of:
- Technical Sales
- Mechanical Engineering
- Manufacturing
- Software Development
- AI & System Design
- Independent Projects

## Source of Truth
Read `00_BRAND/CONTEXT.md` and the relevant folder `CONTEXT.md` before making changes.
Portfolio content is stored in Markdown. Do not invent metrics, achievements, customer names, project results, or technical capabilities.
If a detail is uncertain, mark it `NEEDS_CONFIRMATION` and keep it unpublished until confirmed.

## Content Status Labels
Use exactly these distinctions where appropriate:
- Implemented
- Tested
- In Development
- Concept
- Research
- Exploration

Never present a concept or research effort as a validated prototype or completed product.

## Navigation
- Brand: `00_BRAND/`
- Website content: `01_CONTENT/`
- Project case studies: `02_PROJECTS/`
- Career and resume: `03_CAREER/`
- Design system: `04_DESIGN/`
- Technical implementation: `05_IMPLEMENTATION/`
- Validation: `06_VALIDATION/`
- Deployment: `07_DEPLOYMENT/`

## Working Rules
1. Read the applicable context files before editing.
2. Keep content separate from UI components.
3. Preserve the ICM folder structure; do not flatten it into a generic app.
4. Use reusable, accessible components and responsive layouts.
5. Keep the design restrained, technical, and professional.
6. Prefer real portfolio images/screenshots. Clearly label placeholders.
7. Do not fabricate a GitHub, LinkedIn, email, domain, or resume download URL.
8. Update relevant documentation when architecture or behavior changes.
9. Validate all major deliverables and report actual results.
10. Avoid unnecessary dependencies and backend infrastructure.

## Suggested Stack
Next.js, TypeScript, Tailwind CSS, Lucide icons, Markdown or structured content data.
Use static generation where suitable. The stack may be adjusted if the existing repository already has a sound setup.

## Workflow
1. Audit repository and content.
2. Identify missing facts and assets.
3. Define design tokens and page structure.
4. Build reusable components and routes.
5. Integrate content and case studies.
6. Implement interactions.
7. Validate accessibility, responsive behavior, links, content accuracy, and performance.
8. Prepare deployment instructions.

## Definition of Done
- Website is functional, responsive, and maintainable.
- Navigation, project filtering, project details, and resume/contact links work.
- No fabricated claims or dead links presented as real.
- Visual and functional checks are documented.
- Final report lists files, features, validation, unresolved items, and deployment steps.
