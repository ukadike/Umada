# Claude Code handoff: Nago in Place — Agege Market Welcome

## Purpose

Create a visual-first, accessible prototype showing how visitors encounter Nago while walking through an interactive UMADA world or AR experience. The first scene is the Agege bread market before the blast. A welcome appears in the environment and eventually connects to Nago’s own writing, pronunciation, and signed language.

This is a design exploration. The Nago greeting, alphabet, script, pronunciation, and signs are still being developed.

## Language direction

- Nago must have its **own form**: its own welcome word, writing, spoken enunciation, and signed expression.
- Yoruba was an entry point into the design conversation. It is an influence, not the final Nago wording displayed in the world.
- Do not display **Ẹ káàbọ̀** as the Nago greeting. Do not leave it as the proposed Nago phrase or borrowing.
- Do not invent a replacement Nago word or glyph in the interface. Use a clearly marked design placeholder until Kemi develops and approves the form.
- Do not invent Nago signs, handshapes, or a translation avatar. The signed form needs its own grammar and Deaf-led development.
- Do not invent audio or pronunciation. Mark it as in development until a Nago spoken form is established.

## Canon boundaries

- The Agege bread market is a pre-blast setting connected to Nago’s history.
- Canon does not establish the market as Nago’s origin.
- Do not claim a specific historical community’s symbols, clothes, architecture, or practices without research and approval.
- Keep documented history, Yoruba influence, and UMADA invention clearly distinguished.

## Visual direction

Use the supplied `Nago_AR_Market_Visualization.html` as the first interactive art direction and `Nago_AR_Market_Illustration.svg` as a scene reference. The concept uses deep market green, clay, woven sand, muted gold, and paper. It should feel immersive and human, with a restrained AR frame rather than a generic sci-fi HUD.

The scene shows a market awning with a **design placeholder** labeled “Nago greeting · form in development.” That label explains the mockup; it is not a Nago inscription or glyph. The side card should explain that Yoruba opened the design inquiry and Nago will have its own form.

## Interface states

### Written

Show “Nago greeting · original word and script in development.” Do not display invented Nago text or glyphs.

### Voice

Show “Nago pronunciation in development.” Do not synthesize a pronunciation or imply audio exists.

### Signed

Show “Nago signed form in development.” Explain that it will be developed as a visual language with Deaf signers. No gesture animation or invented sign tokens.

### Context

Explain that this is the Agege bread market before the blast. State that the market is connected to Nago’s history, not confirmed as its origin. Yoruba is a design influence and starting point, while Nago takes its own form.

## Interaction and access requirements

- Mode controls work by keyboard and screen reader, with visible focus and announced state changes.
- Provide a non-AR equivalent of every phrase and context note.
- Future voice or signed media must include captions and text alternatives.
- Support zoom, high contrast, responsive layout, and reduced motion.
- Do not encode meaning with color alone.
- Make overlays dismissible and keep the reason for the inscription available.
- Keep the inscription and AR annotation legible against varied backgrounds.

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

## Requested deliverables

1. Refined desktop and mobile scene and AR overlay.
2. Component structure for market scene, inscription placeholder, mode selector, phrase card, and context note.
3. Content schema that distinguishes Nago’s original form from design influences.
4. Keyboard and screen-reader behavior for all controls.
5. Screenshot or image export of the visual direction.
6. A short list of language and canon questions that remain unresolved.

## Acceptance checks

- No Yoruba phrase appears as the final Nago greeting.
- The image clearly marks the current inscription as a design placeholder.
- The market is not described as Nago’s origin.
- No arbitrary Nago word, glyph, pronunciation, or sign is presented as real.
- Missing audio and signed media are marked as in development.
- Every interaction works without AR, sound, or pointer input.
- The result reads as a thoughtful UMADA world visualization, not a generic dashboard.
