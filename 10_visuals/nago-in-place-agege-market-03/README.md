# Nago in Place 03 — Agege Market Welcome

**Status:** design exploration · prototype v0.1 · not canon
**System:** UMADA / experience layer (future AR)
**Medium:** static HTML + inline SVG + vanilla JS. No external scripts, fonts, or remote assets.
**Brief:** [`HANDOFF.md`](HANDOFF.md) (Kemi's handoff, kept verbatim for provenance)

## Purpose

Show how a visitor meets Nago in the world: walking through the Agege bread market
before the blast, they see a welcome on the awning. The welcome will eventually link to
Nago's own word, script, pronunciation, and signed form. **None of those forms exist
yet**, so every one is shown as an explicit, labelled placeholder.

## What was built

| File | Role |
|---|---|
| `index.html` | Scene, AR overlay, mode selector, phrase card, context note, text version |
| `content.js` | Content model: the only source of every word shown on the page |
| `app.js` | Tabs, toggles, dismiss, live announcements, text-version rendering |
| `styles.css` | Layout, responsive, high contrast, reduced motion, forced colours |
| `screenshots/` | Image exports of the visual direction (see below) |

Open `index.html` directly in a browser. No build step.

### Screenshots

| File | Shows |
|---|---|
| `screenshots/00-scene-ar-overlay.png` | Scene with AR brackets, anchor, and annotation |
| `screenshots/01-desktop-written.png` | Desktop, Written mode |
| `screenshots/02-mobile-signed.png` | 390px phone, Signed mode, annotation stacked under scene |
| `screenshots/03-desktop-high-contrast-context.png` | High contrast, Context mode |
| `screenshots/04-zoom-200-voice.png` | 720px viewport (≈200% zoom), Voice mode |
| `screenshots/05-scene-overlay-dismissed.png` | Scene with the AR overlay dismissed |

## Visual direction

- **Diegetic layer (inside the stage only):** deep market green, clay, woven sand, muted
  gold, paper, coastal sky and sea line. Southern-African coastal per locked geography.
  Figures are deliberately non-specific silhouettes: no clothing, architecture, or
  symbols attributed to a historical community.
- **AR frame:** restrained. Double-stroked corner brackets (ink under paper) on the
  placard, one anchor dot with a leader line, faint viewfinder corners, and one
  annotation tag. No sci-fi HUD.
- **Presentation layer:** toolbar, card, note, and text version stay in the locked
  monochrome archive palette (`assets/css/main.css`). The only world colour outside the
  SVG is the gold edge on the AR annotation, which is diegetic (what the visitor sees in
  place).
- **The placard:** a paper panel that reads "DESIGN PLACEHOLDER", a hatched, dashed,
  intentionally blank centre marked "[ space left blank ]", and the line "Nago greeting ·
  form in development". It is a mockup label, not an inscription or glyph.

## Component structure

```
NagoInPlace (main.nip)
├── Intro + "nothing here is real Nago" notice   role="note"
├── MarketScene (figure#scene)
│   ├── ViewToolbar          role="group": AR overlay · High contrast · Reduce motion (aria-pressed)
│   ├── Stage (.nip-stage)
│   │   ├── SceneSVG         role="img", <title> + <desc> from content.scene.description
│   │   │   ├── world layers (sky, sea, back stalls, awning, counter, bread, figures)
│   │   │   ├── InscriptionPlaceholder  (#placeholder, always visible)
│   │   │   └── AROverlay    (#ar-layer, aria-hidden, dismissible)
│   │   ├── ARAnnotation     HTML tag: "Why a placeholder?" link + Hide button
│   │   └── HUD label        "AR view · prototype" (decorative)
│   └── Caption              short line + <details> full scene description
├── Panel (aside)
│   ├── PhraseCard (#welcome-card)
│   │   ├── ModeSelector     role="tablist": Written · Voice · Signed · Context
│   │   └── ModePanels       role="tabpanel": status badge, primary line, body, placeholder slot
│   └── ContextNote (#placeholder-reason)  why the awning has a placeholder; never dismissible
├── TextVersion              every phrase and note as plain text + source-layers table
└── Announcer                aria-live="polite"
```

## Content schema

`content.js` → `window.UMADA_NAGO_IN_PLACE`. It keeps the handoff's suggested fields and
adds structure that separates **Nago's original form** from **design influences**:

```js
greeting: {
  gloss: "welcome",                 // English gloss, orientation only
  nagoForm: null, nagoScript: null, nagoPronunciation: null, signedMedia: null,
  designInfluence: "Yoruba opened the design inquiry",
  status: "original Nago form in development",
  context: "Agege bread market, before the blast",

  nago: {                           // ORIGINAL NAGO FORM: null until approved
    written: { value: null, script: null, status, statusLabel, approvedBy: null, reviewNote: null },
    spoken:  { value: null, audio: null, captions: null, transcript: null, ... },
    signed:  { value: null, media: null, captions: null, description: null, developmentNote, ... }
  },
  influences: [                     // DESIGN INFLUENCES: credited, never shown as Nago
    { source: "Yoruba", role: "...", displayInWorld: false }
  ]
},
scene: { name, time, relationToNago, inscriptionAnchor, inscriptionState, description },
sourceLayers: [ { layer, statement, status, ref } ],   // canon / this scene / influence / real-world
modes: [ { id, label, heading, status, primary, body[], placeholder } ],
placeholderReason: "..."
```

Rules for filling it in later:

1. A `nago.*.value` may only be set together with `approvedBy` and `reviewNote`.
2. `spoken.audio` requires `captions` and `transcript`. `signed.media` requires
   `captions` and `description`. The UI should refuse to render media without them.
3. Nothing in `influences` is ever rendered in-world as the greeting.
4. Every `sourceLayers` entry names its layer, so documented history, Yoruba influence,
   and UMADA invention stay separate.

## Keyboard and screen-reader behaviour

| Control | Keyboard | Screen reader |
|---|---|---|
| Skip link | First Tab stop; jumps to the welcome card | "Skip to the welcome card" |
| AR overlay / High contrast / Reduce motion | Tab to reach; Enter or Space toggles | Toggle buttons with `aria-pressed`; state change announced ("AR overlay off.") Visible ON/OFF text, so state does not rely on colour |
| Mode tabs | Tab enters the tablist on the selected tab. ←/→ (and ↑/↓) move and select; Home/End jump to first/last. Tab again moves into the panel | `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`; on change the live region reads mode + status line, e.g. "Voice. Nago pronunciation in development." |
| Tab panel | Focusable (`tabindex=0`) so the text can be reached directly | Labelled by its tab; status badge reads "Status: In development" |
| Annotation "Why a placeholder?" | Enter moves focus to the context note | Ordinary link to `#placeholder-reason` |
| Annotation "Hide" | Enter/Space hides the overlay; focus returns to the AR overlay toggle | Labelled "Hide AR overlay" |
| Escape | Anywhere inside the scene, hides the overlay | Announced as above |
| Full scene description | `<details>`; Enter/Space expands | Native disclosure |
| Source-layers table | Scrollable region is focusable at narrow widths | Captioned table with row and column headers |

Further notes:

- The SVG is a single `role="img"` with a title and full description. The AR layer is
  `aria-hidden` because its meaning is repeated in the annotation and the text version.
- Selected state is shown by fill, underline, and position. "in dev." / "note" text sits
  under each tab label. Badges use a dashed outline plus a ◌ mark. No meaning relies on
  colour or hover alone.
- Respects `prefers-reduced-motion` and `prefers-contrast: more` on load, with manual
  overrides. `forced-colors` gets system-colour borders.
- Below 36rem, the annotation stacks under the scene so it never covers the placard.
- Checked with no horizontal scroll at 390px and 720px (≈200% zoom), and no console errors.
- No audio, video, or signing animation exists, so there is nothing to caption yet. The
  schema requires captions and text alternatives before any media can be added.

## Acceptance checks

| Check | Result |
|---|---|
| No Yoruba phrase appears as the final Nago greeting | Pass. No Yoruba wording is displayed anywhere |
| The image clearly marks the inscription as a design placeholder | Pass |
| The market is not described as Nago's origin | Pass. "Connected to Nago's history. Not confirmed as Nago's origin." |
| No arbitrary Nago word, glyph, pronunciation, or sign is presented as real | Pass. All `nago.*` values are `null` |
| Missing audio and signed media are marked as in development | Pass |
| Every interaction works without AR, sound, or pointer input | Pass. Keyboard-tested; text version included |
| Reads as a UMADA world visualization, not a dashboard | For Kemi to judge |

## Reference files: AWAITING FRAGMENT

The handoff names two supplied references that are **not present in this repository**:

- `Nago_AR_Market_Visualization.html` — AWAITING FRAGMENT
- `Nago_AR_Market_Illustration.svg` — AWAITING FRAGMENT

This prototype was built from the handoff's written art direction only. Once those files
arrive, compare them against this build and record the differences here.

## Open questions: language and canon

1. **Which market?** Canon puts Agege-bread influence in Friedmandorstrop (the bread stop
   where Talla/Tallai is known before the blast). Is the "Agege bread market" in this
   brief the same place, or a separate market?
2. **Which blast?** Is "the blast" here the Cape Wipeout blast (March 19, 2226), or a
   different event?
3. **Bread Sign vs. greeting.** `05_world/README.md` names the settlement as the origin of
   the Bread Sign and Proto-Nago exchange. How does a welcome greeting relate to the
   locked core survival signs? Is a greeting a Survival, Care, or Civic family sign, or
   something else?
4. **Is a written inscription diegetic before the blast?** Would a pre-blast market carry
   written Nago at all, or would the welcome be spoken or signed first, with the written
   form added only in the AR retelling?
5. **Signed-form process.** Who leads the Deaf-led development of Nago's signed form, and
   how does it relate to the locked Hand Relay modality, including signers with limited
   hand mobility?
6. **Spoken form.** Will Nago's pronunciation get its own phonology, and who records and
   reviews the first audio?
7. **The AR frame in canon.** Is the AR view the Omoluabi device, a real-world
   companion-app layer, or both?
8. **Gloss.** Is English "welcome" the right gloss, or does Nago's greeting carry a
   different meaning (for example, an offer of bread or safety)?

These are also logged in `01_canon/OPEN_QUESTIONS.md`, items 36–43.
