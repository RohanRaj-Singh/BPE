# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users: the student project group presenting a Business Process Engineering (BPE) assignment live to an instructor and class. The deck also serves the group as a rehearsal and delivery aid through presenter notes, speaker allocation, cue timings, and pacing budgets.

## Product Purpose

Presents a complete process-engineering project on two connected lead-management processes — BP-01 Lead Generation and Registration, and BP-02 Lead Nurturing and Conversion — using Casio UK & Ireland as a public reference case only. The deck exists to demonstrate the work end to end: Discover, Model, Analyse, Redesign, Automate. Success means the audience can follow the reconstructed baseline, the analysis hypotheses, the proposed TO-BE design, the working prototype architecture, and the evidence boundaries without mistaking public context or prototype behaviour for Casio's internal operations or measured business results.

## Positioning

An interactive process-engineering walkthrough rather than a static report companion or an automation showcase: it combines BPMN AS-IS models, recognised analysis lenses, TO-BE redesign, a live browser rule simulator (Lead Lab) mirroring the prototype decision logic, an n8n/Google Sheets/Gmail architecture and demo control room, and an explicit evidence-status dashboard. It keeps product truth and academic-integrity boundaries visible while making the process thinking inspectable.

## Operating Context

Used in a live assessed presentation, typically projected or shared in a browser and navigated scene by scene. The default plan supports five presenters (group leader plus four members) with scene assignments and timing targets; a four-presenter mode redistributes the closing scenes while retaining all group roll numbers. A live prototype segment leaves the deck for the actual n8n workspace, with a checklist and fallback walkthrough/recorded-demo path if live execution is unavailable. Presenter notes carry explanation points, animation cues, transitions, and guardrails for each scene.

## Capabilities and Constraints

- Web-only Vite/React single-page presentation deployed as a static site (Vercel rewrite configuration present).
- 13 scenes: Opening, Business Problem, Context & Scope, Process Discovery, AS-IS Process Models, Process Analysis, TO-BE Process Design, Automation Architecture, Lead Intelligence Demonstration, Actual Prototype Demonstration, Testing & Results, Benefits/Risks/Limitations, Conclusion.
- Interactive elements include BPMN collaboration diagrams, analysis tabs (Seven Wastes, 5 Whys, Impact–Effort, proposed KPIs), TO-BE pipeline, architecture node inspector, Lead Lab rule simulator, testing dashboard, and presenter controls (notes panel, pacing presets, elapsed/budget timer, fullscreen/presenting mode, audio cues).
- Lead Lab runs entirely in the browser on synthetic data and does not connect to n8n; it reproduces validation, scoring, duplicate lookup, consent suppression, and follow-up queue logic.
- Student prototype described in the deck: website form → n8n webhook → validation/scoring → duplicate and consent checks → Google Sheets lead register → Gmail notification to an internal human reviewer, plus a daily follow-up monitor workflow.
- Hard constraints: Casio UK & Ireland is a public reference only (based on a HubSpot-published case study and public website); never imply Casio uses n8n, Google Sheets, or this workflow. No Casio baseline values, operational volumes, failure rates, or measured benefits are claimed. Projected benefits stay labeled projected. Test cases stay labeled expected outcomes until execution evidence is attached. Only synthetic payloads are used on stage.
- Google Sheets is a lightweight lead register, not a full CRM. Human judgement remains required for qualification, duplicate review, and conversion decisions.
- Open decisions/known absences: business-owner validation of the reconstructed baseline is pending (no interviews, shadowing, or internal documents claimed); operational KPI baselines are unavailable; prototype execution logs/screenshots/recorded evidence have not been supplied; the live n8n environment's availability during delivery is not guaranteed.

## Brand Commitments

- Project identity: BPE — "Process Discovery & Automation".
- Group attribution: roll numbers BSEF23M039 (Group Leader), BSEF23M009, BSEF23M014, BSEF23M036, BSEF23M029 remain listed, including in four-presenter mode.
- Academic-integrity framing: Casio UK & Ireland is a public reference case only; the model is a provisional reconstructed baseline; the automated workflow is a student prototype; no claims about Casio's internal systems, staff, or performance.
- Human-controlled communication: n8n sends no marketing email to prospects; Gmail notifications are internal only to the assigned reviewer.
- Consent is a hard gate: opt-out or unknown consent suppresses automated outreach regardless of lead score.

## Evidence on Hand

- `BPE_Assignment_Report_Professional_v2.docx` — written assignment report, including group cover details and test expectations.
- `src/content/notes.ts` — full presenter script notes, cues, transitions, and academic-integrity guardrails per scene.
- `src/content/*.ts` — deck copy, BPMN definitions, analysis content, prototype/architecture material, and Lead Lab demo presets.
- `src/content/testEvidence.ts` — slot for actual test results/evidence references; no execution evidence is currently supplied in the repository.
- `public/` — static brand/favicon assets.
- Absent and not to be fabricated: Casio internal procedures, role-owner confirmations, operational volumes, KPI baselines, measured business outcomes, n8n execution logs/screenshots, and recorded demo footage.

## Product Principles

1. Process discipline before tooling: Discover, Model, Analyse, Redesign, Automate — automation follows the redesigned process.
2. Keep human judgement in control: automation registers, scores, notifies, and monitors; humans decide qualification, duplicates, sensitive cases, and conversion.
3. Guardrails before scores: validation, duplicate review, and explicit consent override urgency or lead score.
4. Evidence honesty over polish: separate public context, reconstructed baseline, platform capability, synthetic tests, and measured results; state what is expected, projected, pending, or unknown.
5. Make reasoning inspectable: show how conclusions are reached through interactive BPMN, analysis lenses, explainable scoring rules, and a live decision trace.

## Accessibility & Inclusion

No formal accessibility standard or audience-specific need has been recorded — open decision. Existing implementation includes reduced-motion support (`MotionConfig reducedMotion="user"`), ARIA labels, keyboard-accessible controls, and a fixed 16:9 stage scaled to fit the viewport.
