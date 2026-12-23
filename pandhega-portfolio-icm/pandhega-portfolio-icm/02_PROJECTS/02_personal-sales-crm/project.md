# Personal Technical Sales CRM (TECH SALES CRM)

**Domain:** Industrial Sales / Software  
**Status:** Implemented & Tested  
**Role:** Independent project

## Overview
An ICM-structured B2B industrial sales CRM (`tech-sales-crm`) built in Next.js 15 App Router specifically for technical sales engineering across industrial machinery, CNC, automation, and metrology.

## Core Modules Implemented
- **Executive Dashboard (`/`)** — KPI cards (Open Opportunities, Follow-Ups Due, Quotation Value, Conversion Rate), Recharts Pipeline-by-Stage chart, Overdue Follow-Ups, and AI Win Insights.
- **Opportunities (`/opportunities` & `/opportunities/[id]`)** — 7-stage drag-and-drop Kanban pipeline (`LEAD` → `QUALIFIED` → `TECHNICAL DISCUSSION` → `QUOTATION` → `NEGOTIATION` → `WON` / `LOST`), 10-field engineering requirement sheet, drawing attachments, and activity timeline.
- **Companies (`/companies` & `/companies/[id]`)** — Industrial account directory with installed machine/product tags, linked contacts, deals, and history.
- **Contacts (`/contacts`)** — Decision Makers, Technical Contacts, and Influencers directory.
- **Quotations (`/quotations`)** — Cost → Margin % → Selling Price calculator, `jsPDF` quotation download, and email dispatch logging.

## Technology
Next.js 15 (App Router), React 19, Tailwind CSS, Recharts, jsPDF, Lucide React, 16 REST API routes, Repository Pattern (`json-driver.js` ready to swap to PostgreSQL/Supabase/MongoDB), Rule-Based AI Engine (`ai-engine.js` ready to upgrade to Gemini/OpenAI).

## Evidence & Verification
- `next build` passed cleanly (18/18 routes compiled, zero errors).
- Verified live in browser at `1440×900` across Dashboard, Opportunities Kanban, Quotations, and Companies with HTTP 200 and zero console errors.
- 4 real UI screenshots stored in `public/images/projects/tech-sales-crm/`.

## Verified Links
- GitHub Repository: https://github.com/sideskewrotate-rgb/tech-sales-crm

## Limitations & Next Steps
- Uses local JSON persistence (`data/db.json`) for local development; requires swapping `src/repositories/` to a managed database before serverless deployment.
- Hosted live demo URL pending managed database migration.
