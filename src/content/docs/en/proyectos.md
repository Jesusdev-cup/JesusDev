---
title: Projects & ecosystem
description: Where the method is applied in production and what each piece contributes.
sidebar: Projects
---

The method is not theory — these products run it in production:

- **arc-intranet** — domain modules (google, permissions, onboarding),
  permission matrix as the single source and built-in diagnostics.
- **arc-time-clock** — idempotent API with `request_id`, rate limiting,
  per-day drafts and an E2E suite.
- **arc-time-clock-extension** — MV3 with minimal permissions, offline queue
  with dedup and no extra login (it reuses the portal session).
- **arc-starter-templates** — remote on-demand payload, wizard with dry-run
  and reset — reversible by design.
- **karibase** — the shared component par excellence: design system + JS
  plugins reusable in any project.
- **lienzo-astra** — convention over configuration as a theme: everything is
  tuned from the Customizer, nothing hardcoded.
- **minuflow** — multi-tenant QR menu & ordering SaaS: one domain model
  shipped as four products (React app, Astro site, NestJS server, Flutter
  app) with a single source of truth per layer.
- **teradev-web-kit** — commercial pipeline as chainable commands: one
  business rule = one function, the CSV is the contract, every step is
  resumable and reversible.
- **teradev-social-kit** — the same pipeline applied to social media: a twin
  kit sharing data format and rules, proof the method replicates.
- **flow-apps** — five Flutter molds with the same anatomy (`contract.dart`
  + `shared/ui`): a new mobile product plugs in without touching the rest.

## Karibase, the central piece

Everything else composes on top of **karibase**: utilities, components and JS
plugins that live once. When a project needs a new piece, it is born in the
project and returns to karibase if used twice — that is how the ecosystem
grows without duplication.
