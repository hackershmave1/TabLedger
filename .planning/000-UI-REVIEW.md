# UI Review

**Scope:** Entire shipped app UI (`popup.html`, `dashboard.html`, `styles.css`, UI behavior in `dashboard.js` / `popup.js`)

**Mode:** Fallback audit (phase tooling unavailable: `gsd-sdk` not installed, no executed phase directory present)

**Method:** Code-only 6-pillar review. No Playwright/MCP screenshot verification was available in this session.

---

## Score Summary

**Overall:** 15/24

| Pillar | Score | Verdict |
| --- | --- | --- |
| Copywriting | 3/4 | Strong but inconsistent vocabulary |
| Visuals | 3/4 | Cohesive and purposeful, slightly over-dense |
| Color | 2/4 | Good base palette, inconsistent token execution |
| Typography | 2/4 | Legible overall, too much tiny helper text |
| Spacing | 3/4 | Mostly consistent, some crowded control clusters |
| Experience Design | 2/4 | Powerful but cognitively heavy for first-time use |

---

## Top Fixes

1. Define and normalize the missing color tokens, then simplify semantic color use across Workspace and Library.
2. Reduce cognitive load in the main dashboard by separating “workflow actions” from “power tools”.
3. Raise the readability floor by increasing the smallest recurring text styles and reducing all-caps labeling.
4. Unify product language around AI actions, navigation modes, and state transitions.

---

## 1. Copywriting — 3/4

### What is working

- The product voice is clear and concrete. Labels like `Capture All Windows`, `Save to Library`, `Open Workspace`, and `Export to Obsidian` are action-oriented and specific. Evidence: `popup.html:21-29`, `dashboard.html:115-128`, `dashboard.html:405-412`.
- Empty-state and progress language usually tell the user what will happen next instead of just stating that nothing exists. Evidence: `dashboard.html:257-260`, `dashboard.js:1563-1612`, `dashboard.js:4914-4969`.
- The Workspace feature explains status changes well while a search or generation is running. Evidence: `dashboard.js:4930`, `dashboard.js:5064`, `dashboard.js:5075`.

### Main issues

- The vocabulary is not fully normalized. The UI uses `Draft`, `Library`, `Browsing Library`, `Workspace`, and `Project Architect` as overlapping concepts. Evidence: `dashboard.html:235-236`, `dashboard.html:270-271`, `dashboard.html:401-402`.
- AI action language shifts between `Fill with AI`, `Use AI`, `Enhance with AI`, `AI enriching`, and `Generate Project Kit`, which increases mental parsing cost. Evidence: `dashboard.html:242-248`, `dashboard.html:323-324`, `dashboard.js:1644-1654`, `dashboard.js:5041-5087`.
- Some copy creates mild trust friction because it says support is “coming soon” while related groundwork exists in the product. Even if technically true from a UX standpoint, the message is long and defensive. Evidence: `dashboard.html:430-433`.

### Recommendations

- Pick one canonical noun for the saved area and use it everywhere.
  Suggested pattern:
  `Library` in navigation, `Browsing Library` only in descriptive/help text.
- Pick one canonical verb set for AI actions.
  Suggested pattern:
  `Fill with AI` for one item, `Enrich with AI` for a batch, `Generate Project Kit` for Workspace.
- Shorten the Workspace “coming soon” explanation and move the nuance into a help affordance or docs.

### Why this matters

When the product surface is dense, inconsistent terminology creates extra learning cost. The current copy is individually good, but the system language is not yet unified enough to make the app feel simpler than it really is.

---

## 2. Visuals — 3/4

### What is working

- The visual language is cohesive across popup, dashboard, modals, cards, chips, and empty states. Evidence: `styles.css:65-107`, `styles.css:1507-1546`, `styles.css:1570-1925`.
- The brand mark and hero card give the app a clear identity without relying on stock extension UI patterns. Evidence: `dashboard.html:13-20`, `styles.css:238-287`.
- Card/chip treatments create a strong “structured knowledge workspace” feel that matches the product promise. Evidence: `styles.css:828-906`, `styles.css:1023-1120`, `styles.css:1572-1861`.

### Main issues

- The hero region tries to carry too much at once: brand, settings, workflow CTAs, phase strip, session controls, search, stats, and status. The result is capable but visually crowded. Evidence: `dashboard.html:11-192`.
- The main app visually behaves like three products on one page: capture workflow, library manager, and research workspace. The view toggle helps, but the surrounding chrome still signals all of them at once. Evidence: `dashboard.html:195-231`.
- Workspace results are visually tidy but thin on scan value. Each result card collapses title and URL aggressively and gives little reason to trust why a source was matched. Evidence: `dashboard.js:4979-5038`, `styles.css:1667-1748`.

### Recommendations

- Visually separate “workflow” from “management” tools.
  Example:
  keep capture/save actions in the hero, but move import/sync/library bulk tools into a dedicated library utility row.
- Treat the current active view more like a destination.
  Example:
  change the section heading/background treatment more noticeably between Draft, Library, and Workspace.
- Upgrade Workspace result cards to show one more layer of meaning.
  Example:
  session title, why it matched, or a short description snippet.

### Why this matters

The app already looks intentional. The next visual gain is not “more styling” but clearer hierarchy, so users can tell what deserves attention right now and what is secondary.

---

## 3. Color — 2/4

### What is working

- The palette is coherent and appropriate for a dark productivity tool. The blue/indigo/teal core works well with the app’s “knowledge workspace” positioning. Evidence: `styles.css:1-20`.
- Status colors for success, warning, and danger are present and generally used in sensible places. Evidence: `styles.css:643-647`, `styles.css:2171-2173`, `styles.css:2349+`.

### Main issues

- The stylesheet uses color tokens that are not defined in `:root`, notably `--text-muted` and `--indigo`. Evidence: `styles.css:1-20`, `styles.css:1591-1595`, `styles.css:1643-1649`, `styles.css:1693-1699`, `styles.css:1917-1923`.
- Because those tokens are missing, some elements will silently fall back to inherited/default behavior instead of rendering the intended muted or accent treatment. This is a real UI quality bug, not just a style preference.
- Indigo/blue carries too many jobs at once: brand, active state, AI affordance, focus treatment, and info emphasis. That weakens semantic contrast between navigation, action, and state.

### Recommendations

- Define the missing tokens immediately.
  Suggested additions:
  `--text-muted`, `--text-secondary`, `--indigo`, and optional semantic aliases like `--accent`, `--info`.
- Split “brand accent” from “AI accent” from “focus ring” if you want the UI to scale without feeling monochrome.
- Audit every status surface for contrast on dark backgrounds after token cleanup.

### Why this matters

Color is currently doing a lot of interface work. If the token system is unreliable, the product loses visual consistency exactly where it needs to signal trust, state, and emphasis.

---

## 4. Typography — 2/4

### What is working

- The type hierarchy is understandable at a macro level: hero title, section headings, card titles, helper copy, chips, and status text are visually distinct. Evidence: `styles.css:289-356`, `styles.css:1422-1493`, `styles.css:1839-1885`.
- URLs, metadata, and helper content are styled consistently within each component family.

### Main issues

- Too much of the interface relies on 11px–12px text, especially for pills, metadata, helper text, prompts, and Workspace supporting copy. Evidence: `styles.css:1518-1528`, `styles.css:1622-1626`, `styles.css:1661-1664`, `styles.css:1729-1736`, `styles.css:1777-1818`, `styles.css:2290-2338`.
- Repeated uppercase mini-labels (`field span`, `eyebrow`) add polish, but at this density they make the product feel more technical and less effortless. Evidence: `styles.css:357-364`, `styles.css:494-499`.
- The popup and dashboard both use strong visual density with relatively small type, which can make the interface feel busier than necessary for a productivity tool.

### Recommendations

- Increase the smallest recurring type sizes by 1-2px.
  Prioritize:
  workspace metadata, helper text, progress notes, and filter/support text.
- Use uppercase labels more selectively.
  Keep them for structural overlines, not every field label.
- Consider giving primary titles and section intros slightly more breathing room before the controls begin.

### Why this matters

Typography is where this UI currently feels most “compressed.” The product is information-rich, so the best way to reduce anxiety is to make reading easier, not denser.

---

## 5. Spacing — 3/4

### What is working

- The spacing system is mostly consistent and grid-driven. Cards, fields, lists, and modal interiors feel related instead of improvised. Evidence: `styles.css:55-86`, `styles.css:140-216`, `styles.css:828-906`, `styles.css:1753-1895`.
- Empty states, cards, and progress modules generally have enough inner padding to feel deliberate.
- The responsive rules do make the app usable on smaller widths by stacking the main flexible rows and collapsing editor grids to one column. Evidence: `styles.css:1387-1419`.

### Main issues

- Some control groups are packed too tightly for their importance, especially the hero actions, library utility row, and view tabs when many options compete at once. Evidence: `dashboard.html:115-128`, `dashboard.html:274-295`, `styles.css:321-387`, `styles.css:1507-1546`, `styles.css:2130-2173`.
- Mobile responsiveness is only partially addressed. The app adjusts some rows and grids, but there is no deeper rethink of control density or section order on narrow widths. Evidence: `styles.css:1387-1419`.
- The sticky bulk delete bar is visually improved, but it adds another bottom-anchored layer in an already dense library view. Evidence: `styles.css:732-787`, `dashboard.html:391-394`.

### Recommendations

- Add a second level of responsive reduction for dense utility clusters.
  Example:
  stack library header tools, wrap view tabs more deliberately, and shorten button copy on narrow widths.
- Increase vertical separation between major task bands:
  hero workflow, current-state controls, and content pane.
- Reserve sticky UI for only the highest-urgency bulk actions, and visually down-rank it when the selection is small.

### Why this matters

Spacing is not broken; it is just nearing capacity. The app is feature-rich enough now that spacing needs to help prioritize, not merely fit everything on screen.

---

## 6. Experience Design — 2/4

### What is working

- The app supports serious workflows: capture, review, save, reopen, import, sync, enrich, and research. That breadth is impressive.
- Important long-running processes do provide feedback: import progress, sync state, AI enrichment badges, and Workspace status updates. Evidence: `dashboard.html:297-356`, `dashboard.js:1615-1645`, `dashboard.js:4600-4688`, `dashboard.js:4914-5088`.
- The phase strip is a good framing device for the draft flow and gives novice users a visible path. Evidence: `dashboard.html:133-148`, `styles.css:1422-1493`.

### Main issues

- The product has grown beyond a single-surface mental model. Users are being asked to understand workflow state, view state, AI state, import state, sync state, and workspace state at once.
- The phase strip disappears in practical importance once the user starts using Library or Workspace, but it still occupies prominent visual territory in the shared shell. Evidence: `dashboard.html:132-193`, `styles.css:2050-2058`.
- Import and library-management capabilities are powerful, but their affordances are compressed into small utility buttons instead of being treated as major product features. Evidence: `dashboard.html:274-356`.
- Workspace explains search/generation status well, but source trust is underdeveloped: users can see what matched, not why it matched. Evidence: `dashboard.js:4940-4969`, `dashboard.js:4979-5038`.

### Recommendations

- Reframe the app IA into clearer mode ownership.
  Suggested mental model:
  `Capture`, `Library`, and `Workspace` are first-class destinations, not just tab switches inside one workflow shell.
- Reduce shared chrome when a user is in Library or Workspace.
  Example:
  hide or shrink capture-phase framing when it is irrelevant.
- Promote import and sync into clearer mini-flows with stronger visual entry points.
- Add “why this matched” or “source from session X” context to Workspace results.

### Why this matters

Right now the UI is most challenging at the product-architecture level, not the component level. The app feels capable, but that capability is arriving faster than the navigation model is being simplified.

---

## Best Parts of the Current UI

- The app has a distinct identity instead of generic extension UI.
- Draft, Library, and Workspace each have real product value, not placeholder screens.
- Progress and status feedback are better than average for a browser extension.
- The popup is compact and sensible, with a strong primary action and useful secondary routes. Evidence: `popup.html:21-29`.

---

## Recommended Priority Order

1. **Fix design-token reliability**
   Why:
   The missing CSS variables are a correctness problem and can undermine visual consistency in subtle ways.

2. **Clarify information architecture**
   Why:
   The current UI’s biggest friction is cognitive load, not aesthetics.

3. **Raise the readability floor**
   Why:
   Small helper text and dense utility clusters make the app feel more complex than it needs to.

4. **Improve Workspace result confidence**
   Why:
   Users will trust generated project kits more when they can understand source selection quality.

---

## Summary Verdict

This is a strong, ambitious UI with a real product point of view. The component craft is already above average, and the app does a good job of signaling that it is a serious tool rather than a toy extension.

The next level is not “make it prettier.” It is to make the growing feature set feel calmer, more unified, and easier to parse. The highest-value improvements are in IA clarity, typography/readability, and color-token discipline.
