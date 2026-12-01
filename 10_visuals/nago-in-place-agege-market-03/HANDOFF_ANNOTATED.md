# Claude Code handoff: Nago in Place — Agege Market Welcome (annotated)

Kemi's original handoff is kept unchanged in [`HANDOFF.md`](HANDOFF.md). This copy adds build comments under each section. Each comment says what the prototype does and anything still to decide.

---

## Purpose

Create a visual-first, accessible prototype showing how visitors encounter Nago while walking through an interactive UMADA world or AR experience. The first scene is the Agege bread market before the blast. A welcome appears in the environment and eventually connects to Nago's own writing, pronunciation, and signed language.

This is a design exploration. The Nago greeting, alphabet, script, pronunciation, and signs are still being developed.

> **Comment:** Built in `10_visuals/nago-in-place-agege-market-03/`. It's labelled "design exploration · not canon" in the page, the README, and the visuals index.

## Language direction

- Nago must have its **own form**: its own welcome word, writing, spoken enunciation, and signed expression.
- Yoruba was an entry point into the design conversation. It is an influence, not the final Nago wording displayed in the world.
- Do not display **Ẹ káàbọ̀** as the Nago greeting. Do not leave it as the proposed Nago phrase or borrowing.
- Do not invent a replacement Nago word or glyph in the interface. Use a clearly marked design placeholder until Kemi develops and approves the form.
- Do not invent Nago signs, handshapes, or a translation avatar. The signed form needs its own grammar and Deaf-led development.
- Do not invent audio or pronunciation. Mark it as in development until a Nago spoken form is established.

> **Comment:** No Yoruba wording appears anywhere on the page. Yoruba is recorded only in the schema's `influences` list, marked never to be shown in the world. Every Nago value is `null`. There's no play button, so nothing suggests audio exists. There's no gesture art or avatar.
>
> **To decide:** the card shows the English gloss "welcome" for orientation. If the Nago greeting means something else (for example, an offer of bread or safety), the gloss should change. That's open question 43.

## Canon boundaries

- The Agege bread market is a pre-blast setting connected to Nago's history.
- Canon does not establish the market as Nago's origin.
- Do not claim a specific historical community's symbols, clothes, architecture, or practices without research and approval.
- Keep documented history, Yoruba influence, and UMADA invention clearly distinguished.

> **Comment:** The page says "connected to Nago's history, not confirmed as its origin." The people are plain silhouettes with no clothing, and the stalls are simple shapes. A source-layers table separates canon, this scene, design influence, and real-world reference.
>
> **One tension to flag:** `05_world/README.md` and `docs/world/OVERVIEW.md` call Friedmandorstrop the "origin location of the Bread Sign and Proto-Nago exchange." That isn't the same as Nago's origin, but readers could mix them up. I didn't name Friedmandorstrop in the scene because linking it to this market would be my inference. Open questions 36 (which market?) and 37 (which blast?) cover this.

## Visual direction

Use the supplied `Nago_AR_Market_Visualization.html` as the first interactive art direction and `Nago_AR_Market_Illustration.svg` as a scene reference. The concept uses deep market green, clay, woven sand, muted gold, and paper. It should feel immersive and human, with a restrained AR frame rather than a generic sci-fi HUD.

The scene shows a market awning with a **design placeholder** labeled "Nago greeting · form in development." That label explains the mockup; it is not a Nago inscription or glyph. The side card should explain that Yoruba opened the design inquiry and Nago will have its own form.

> **Comment:** **Neither reference file arrived.** Only this handoff was uploaded, so both are logged as `AWAITING FRAGMENT`, and I worked from the written direction above. Please send them so I can compare.
>
> The palette is used only inside the scene. The page around it stays in the locked monochrome archive style. The one exception is a gold edge on the AR tag, which I treated as part of the world. Tell me if you'd rather it stay monochrome.
>
> The AR frame is just corner brackets around the placard, one anchor line, one tag, and faint corners at the edge of the frame. The placard has a hatched, blank centre marked "[ space left blank ]" so it can't be read as a glyph.

## Interface states

### Written

Show "Nago greeting · original word and script in development." Do not display invented Nago text or glyphs.

### Voice

Show "Nago pronunciation in development." Do not synthesize a pronunciation or imply audio exists.

### Signed

Show "Nago signed form in development." Explain that it will be developed as a visual language with Deaf signers. No gesture animation or invented sign tokens.

### Context

Explain that this is the Agege bread market before the blast. State that the market is connected to Nago's history, not confirmed as its origin. Yoruba is a design influence and starting point, while Nago takes its own form.

> **Comment:** All four modes use this wording exactly. Each has a dashed "Status: In development" badge and a hatched placeholder box. The Signed mode also mentions signers with limited hand mobility, because canon already requires that of Hand Relay.
>
> **To decide:** is Hand Relay the starting point for the Deaf-led signed form, or will the signed form be developed separately? That's open question 40.

## Interaction and access requirements

- Mode controls work by keyboard and screen reader, with visible focus and announced state changes.
- Provide a non-AR equivalent of every phrase and context note.
- Future voice or signed media must include captions and text alternatives.
- Support zoom, high contrast, responsive layout, and reduced motion.
- Do not encode meaning with color alone.
- Make overlays dismissible and keep the reason for the inscription available.
- Keep the inscription and AR annotation legible against varied backgrounds.

> **Comment:** All seven are covered:
>
> - **Keyboard:** arrow keys, Home and End move between modes, and a screen reader announces each change.
> - **Text version:** a full text version sits at the bottom of the page.
> - **Future media:** the schema requires captions and a transcript before audio can be added, and captions and a description before signed media can.
> - **Zoom and layout:** checked on a 390px phone and at 200% zoom.
> - **High contrast and reduced motion:** both can be switched on by hand, and both follow the visitor's system settings.
> - **Not colour alone:** every state also shows ON/OFF text, an underline, or a dashed border.
> - **Dismissing:** the overlay closes with "Hide", the toggle, or Escape. The "Why the awning has a placeholder" note stays on the page either way.
> - **Legibility:** the brackets have a dark outline under a light line, and the tag has a solid background. On phones the tag moves below the scene so it never covers the placard.

## Suggested content model

```js
const greeting = {
  gloss: "welcome",
  nagoForm: null,
  nagoScript: null,
  nagoPronunciation: null,
  signedMedia: null,
  designInfluence: "Yoruba opened the design inquiry",
  status: "original Nago form in development",
  context: "Agege bread market, before the blast"
};
```

Keep unavailable fields `null` and render explicit in-development states. Do not add remote assets, invented lexical forms, historical symbols, or signed-language content without a source and review note.

> **Comment:** I kept all your fields unchanged and added:
>
> - `nago.written`, `nago.spoken` and `nago.signed`, each with a `null` value plus `approvedBy` and `reviewNote`.
> - `influences[]` with `displayInWorld: false`.
> - `sourceLayers[]`.
>
> The page has no remote assets: no CDN scripts or web fonts.

## Requested deliverables

1. Refined desktop and mobile scene and AR overlay.
2. Component structure for market scene, inscription placeholder, mode selector, phrase card, and context note.
3. Content schema that distinguishes Nago's original form from design influences.
4. Keyboard and screen-reader behavior for all controls.
5. Screenshot or image export of the visual direction.
6. A short list of language and canon questions that remain unresolved.

> **Comment:** Where each one is:
>
> 1. `index.html` and `styles.css`
> 2. The component tree in the README
> 3. `content.js`, with the rules in the README
> 4. A table in the README
> 5. Six PNGs in `screenshots/`: desktop, phone, high contrast, 200% zoom, and the scene with the overlay on and off
> 6. Eight questions, numbered 36–43 in `01_canon/OPEN_QUESTIONS.md` and also added to `data/open_questions.json`

## Acceptance checks

- No Yoruba phrase appears as the final Nago greeting.
- The image clearly marks the current inscription as a design placeholder.
- The market is not described as Nago's origin.
- No arbitrary Nago word, glyph, pronunciation, or sign is presented as real.
- Missing audio and signed media are marked as in development.
- Every interaction works without AR, sound, or pointer input.
- The result reads as a thoughtful UMADA world visualization, not a generic dashboard.

> **Comment:** The first six pass. The seventh is your judgement.
>
> **Questions where your answer would change the build:**
>
> - Would a market before the blast have written Nago at all, or does the written inscription belong only to the AR retelling? (question 39)
> - Is the AR view the Omoluabi device? (question 42) If it is, the "AR view · prototype" label and the frame style should change.
