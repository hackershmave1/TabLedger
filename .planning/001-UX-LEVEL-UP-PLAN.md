# UX Level-Up Plan

**Product:** TabLedger

**Source inputs:** [000-UI-REVIEW.md](/home/shay/Projects/ChromeExtension/.planning/000-UI-REVIEW.md), [README.md](/home/shay/Projects/ChromeExtension/README.md), current shipped UI in `popup.html`, `dashboard.html`, `dashboard.js`, `popup.js`, and `styles.css`

**Mode:** Standalone fallback plan. The full GSD phase planner is not available in this repo, so this roadmap is written directly into `.planning/`.

---

## Goal

Make TabLedger feel like one coherent product instead of several powerful features sharing one screen.

The target UX is:

- A first-time user can understand the app's primary destinations in under 10 seconds.
- The dashboard feels calmer and easier to scan without losing power-user capability.
- AI and Workspace features feel trustworthy because the app explains what it is doing and why.
- The Library becomes easier to manage at scale.
- Narrow-screen and accessibility behavior feel intentionally designed, not merely compressed.

---

## North-Star Outcomes

### 1. Product clarity

Users should immediately understand the difference between:

- `Capture`
- `Library`
- `Workspace`

### 2. Lower cognitive load

The UI should show the current task first and relegate secondary tools to the background.

### 3. Higher trust

AI actions, matching logic, sync state, and import state should be legible and explainable.

### 4. Better readability

Typography, spacing, and color usage should reduce fatigue during long sessions.

### 5. Scalable design system

The product should have a reliable token and language system so future features do not increase visual drift.

---

## Guiding Principles

1. Calm before capability
   Show the current job clearly before exposing every tool.

2. One concept, one label
   Use one canonical name per destination and one canonical verb set for AI actions.

3. Progressive disclosure
   Keep advanced controls available, but not in the primary scan path.

4. Trust through explanation
   Surface why something happened, not just that it happened.

5. Readability beats density
   Favor legible type, contrast, and spacing over fitting everything above the fold.

6. Systemize before polishing
   Fix tokens, copy, and IA first so styling improvements compound instead of fighting entropy.

---

## Workstreams

## A. Foundation and UX System

### Objectives

- Stabilize the design token layer
- Normalize product language
- Establish a lightweight UX QA baseline

### Key changes

- Define missing CSS tokens such as `--text-muted` and `--indigo`
- Consolidate semantic color roles for accent, status, focus, and AI
- Create a product vocabulary table for destinations, actions, and statuses
- Standardize recurring button and status copy
- Add a UX smoke checklist for desktop, narrow-width, empty, loading, success, and error states

### Why this comes first

The current UI already has a strong visual direction, but missing tokens and inconsistent language make the product feel less polished than it is. Fixing the system layer first makes every later UX improvement easier and safer.

### Success criteria

- No undefined CSS variables remain in `styles.css`
- Destination names and AI action labels are consistent across popup, dashboard, and README
- All major states have reviewed copy and contrast-safe status treatments

---

## B. Information Architecture and App Shell

### Objectives

- Turn the app into three clearly owned destinations
- Reduce shared chrome that is irrelevant to the current mode
- Make the first screen calmer and easier to parse

### Key changes

- Reframe `Capture`, `Library`, and `Workspace` as first-class destinations, not just view toggles
- Redesign the top shell so mode-specific controls dominate while unrelated controls recede
- Limit the capture phase strip to the capture flow instead of showing it as persistent page framing
- Move power tools like sync, import, and bulk operations into context-appropriate subareas
- Make the active destination visually distinct through heading, section intro, and container treatment

### Why this is high priority

The biggest UX problem is product-architecture complexity. Users are not struggling because the buttons are ugly; they are struggling because too many concepts coexist in the same frame. Solving IA will unlock the biggest perceived quality jump.

### Success criteria

- A new user can correctly identify the purpose of each destination after a quick glance
- The main dashboard top area contains fewer simultaneous action clusters
- Capture-only framing disappears or minimizes when the user is in Library or Workspace

---

## C. Capture and Review Flow

### Objectives

- Make the primary capture flow feel guided and lightweight
- Reduce hesitation during review and save
- Clarify AI usage choices

### Key changes

- Simplify the hero area around one primary capture action and one secondary route
- Improve step framing for review, naming, and save states
- Reduce tiny helper text and all-caps micro-labeling in draft-related UI
- Unify AI verbs:
  `Fill with AI` for one item, `Enrich with AI` for batch or library actions, `Generate Project Kit` for Workspace
- Make save outcomes clearer with stronger completion feedback and better post-save next steps

### Why this matters

The capture flow is the product's entry point. If it feels dense, the whole app feels dense. A more guided experience will make TabLedger feel faster even if the underlying feature set stays the same.

### Success criteria

- Fewer competing actions in the capture hero
- Clearer draft-to-save progression
- No ambiguous AI action labels in the capture flow

---

## D. Library Management Experience

### Objectives

- Make the library feel powerful without feeling crowded
- Improve management at scale
- Give import and sync the clarity of real features, not utility buttons

### Key changes

- Split library controls into search and filter, organization, and bulk-action zones
- Convert import and sync into clearer mini-flows with explicit state and outcome messaging
- Improve bulk selection behavior and the visual priority of the sticky bulk bar
- Revisit empty, sparse, and heavy-library states so the page still feels intentional with very different data volumes
- Make edit, reopen, enrich, import, and sync actions easier to distinguish by intent

### Why this matters

The Library is where long-term value accumulates. If it feels cluttered or hard to manage, users may still capture tabs but will not build durable habits around the product.

### Success criteria

- Large saved libraries remain easy to scan and act on
- Import and sync flows communicate progress, completion, and failure more clearly
- Bulk actions feel deliberate instead of visually tacked on

---

## E. Workspace Trust and Project Architect UX

### Objectives

- Increase trust in source matching and generation
- Make Workspace feel more explainable and professional
- Reduce uncertainty before and after generation

### Key changes

- Improve source result cards with stronger metadata and "why this matched" explanations
- Make source selection and deselection more legible before generation
- Clarify prompt-editing expectations so users know what to change and why
- Upgrade generation states with better progress messaging and stronger result framing
- Improve export affordances and post-generation actions

### Why this matters

Workspace is where the product makes its biggest promise. It is also where user trust is most fragile. Better explainability will improve confidence more than visual polish alone.

### Success criteria

- Users can explain why a source was included in a generated kit
- Users feel confident editing prompts before generation
- Generated output and export actions feel like a complete flow rather than a raw result dump

---

## F. Responsive, Accessibility, and Finish Pass

### Objectives

- Make the app feel intentionally designed on smaller widths
- Improve accessibility and reduce reading fatigue
- Add polish after the structural issues are solved

### Key changes

- Create a small-screen layout strategy for each destination instead of relying on generic stacking
- Raise the minimum recurring text size in helper and metadata patterns
- Recheck contrast, focus states, and keyboard reachability across major controls
- Refine empty states, transitions, and status presentation after IA changes land
- Ensure popup and dashboard feel like the same product at different scales

### Why this comes after shell and flow work

Responsive and polish work are most effective after the major structure is settled. Otherwise we risk polishing a layout that will be rearranged anyway.

### Success criteria

- Narrow-width layouts feel prioritized, not compressed
- Core flows are keyboard-usable and visually clearer
- Typography and spacing support long browsing-management sessions

---

## Recommended Execution Order

### Phase 1. Foundation reset

Ship Workstream A first.

**Reason:** It removes correctness issues and creates a stable UX system for everything else.

### Phase 2. IA and shell redesign

Ship Workstream B next.

**Reason:** This produces the largest user-perceived improvement and defines the new layout contract for later work.

### Phase 3. Core daily flows

Ship Workstreams C and D after the shell changes.

**Reason:** Capture and Library are the most frequently used journeys and should inherit the new structure immediately.

### Phase 4. Trust-heavy advanced flow

Ship Workstream E after core flows are stable.

**Reason:** Workspace improvements will be more effective once the navigation model and shared design language are settled.

### Phase 5. Accessibility and finish

Ship Workstream F as a formal pass across all destinations.

**Reason:** This is where we lock in quality and prevent regressions across the redesigned UI.

---

## Suggested Milestone Breakdown

## Milestone 1. UX Foundation

- Token cleanup
- Copy system and vocabulary alignment
- UX QA checklist

## Milestone 2. Navigation and Shell

- Destination-first app shell
- Capture-only framing reduced to capture mode
- Contextual tool placement

## Milestone 3. Capture and Library

- Guided capture/review/save flow
- Clear library control zoning
- Better import and sync mini-flows

## Milestone 4. Workspace Confidence

- Explainable matching
- Clearer generation setup
- Stronger output framing and export flow

## Milestone 5. Accessibility and Responsive Polish

- Small-screen layouts
- Typography and contrast pass
- Keyboard and focus QA

---

## Verification Plan

## Heuristic review

After each milestone, review against these questions:

- Is the current task visually obvious within 3 seconds?
- Are there fewer competing high-emphasis actions on screen?
- Are labels consistent with the shared vocabulary?
- Can the user explain what will happen before clicking?

## Task-based UX checks

Run these scenario tests after relevant milestones:

1. Capture tabs, clean categories, save to library
2. Find a previously saved session and reopen it
3. Import bookmarks and understand what happened
4. Sync sessions and understand state and outcome
5. Generate a Workspace kit from selected sources
6. Export a result to Obsidian

## Accessibility checks

- Keyboard traversal across popup and dashboard
- Focus visibility on all primary actions
- Contrast review for text, status chips, and buttons
- Narrow-width review around 360px to 768px layouts

## Regression checks

- `node --check background.js`
- `node --check dashboard.js`
- `node --check popup.js`
- `node tests/test_dedup.js`

---

## Metrics to Watch

Even lightweight manual measurement will help.

- Time to first successful capture and save
- Time to find and reopen a saved session
- Time to generate a Workspace kit
- Number of visible primary actions in each destination
- Number of ambiguous or duplicated product labels
- Number of small-text patterns below the new minimum size

---

## Immediate Next Actions

1. Fix the token and terminology issues in `styles.css`, `dashboard.html`, `dashboard.js`, `popup.html`, `popup.js`, and `README.md`.
2. Sketch a new destination-first shell for `Capture`, `Library`, and `Workspace`.
3. Implement the shell first in `dashboard.html` and `styles.css`, then adapt `dashboard.js`.
4. Re-run the UI review after the shell lands to confirm cognitive-load reduction before deeper polish work.

---

## Summary

The highest-value path is:

1. Stabilize the system layer
2. Simplify the product architecture
3. Improve the core daily flows
4. Increase trust in Workspace
5. Lock in responsive and accessibility quality

That order matters because TabLedger's main UX challenge is not lack of features or lack of style. It is that the product has grown faster than its interface hierarchy. This plan fixes the hierarchy first so every later improvement compounds.
