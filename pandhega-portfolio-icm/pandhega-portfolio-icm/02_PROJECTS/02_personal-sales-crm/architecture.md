# Personal Sales CRM — Architecture Draft

## Proposed Stack
Django backend, relational database, and responsive web UI. Excel/VBA may remain a separate supporting workflow rather than being forced into the web app.

## Proposed Layers
- Data model: accounts, contacts, opportunities, activities
- Business logic: stage transitions, follow-up rules
- UI: dashboard, account page, opportunity board, activity timeline
- Reporting: counts and pipeline summaries derived from actual records

## Open Decisions
- Single-user or multi-user
- Database choice
- Authentication requirements
- Import/export needs
- Quotation and product catalog scope
