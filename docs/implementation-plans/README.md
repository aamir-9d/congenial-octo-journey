# Implementation plans

One file per piece of work, named `<what>-plan.md`. A plan records the problem,
the approach and why it beat the alternatives, the phases, how each was
verified, and what is still not known. Rejected options stay in the file on
purpose, so nobody proposes them again without the reason in front of them.

The first line under the title is a bold **Status** line. Update it when a
phase lands; do not delete what came before.

What happened in a session goes in `changelog/`. What a plan decided goes here.

**This repository is public.** No personal email addresses, account names,
keys, client names, prices or anything confidential in a plan.

| Plan | Area | Question it answers |
| --- | --- | --- |
| [e2e-apps-mcp-plan.md](e2e-apps-mcp-plan.md) | The E2E Apps MCP server | What is built, in what order, and what waits on the owner? |
| [mcp-launch-and-automation-page-plan.md](mcp-launch-and-automation-page-plan.md) | Deploying the MCP, account sign-in, listings, the new Automation page | In what order does it go live, and what do Google and the assistants require? |
| [seo-prompt-set-two-plan.md](seo-prompt-set-two-plan.md) | Search | Which of a second set of thirteen SEO prompts to use, and how? |
| [design-system-2026-12-04-plan.md](design-system-2026-12-04-plan.md) | One design system for every page; full-site audit | How do we lock the design so every page and post follows it, and what is wrong today? |
| [design-unslop-2026-12-04-plan.md](design-unslop-2026-12-04-plan.md) | Look, reading load and motion | Why the site reads as AI-made and wordy, and what to change in what order? |
| [seo-audit-2026-11-28-plan.md](seo-audit-2026-11-28-plan.md) | Search and AI answers | Which audit actions are done in code, and which are left? |

Older plans written before this folder existed: `docs/redesign-plan.md`,
`docs/growth-plan.md`, `docs/seo-aeo-geo-log.md`.
