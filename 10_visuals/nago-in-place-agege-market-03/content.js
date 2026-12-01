/* Nago in Place — Agege Market Welcome · content model v0.1
 *
 * Rules (from HANDOFF.md, NAGO_NO_GENERIC_GLYPHS_RULE.md, NO_FABRICATION_RULE.md):
 * - Every original-Nago field stays `null` until Kemi develops and approves the form.
 *   The interface renders an explicit "in development" state for each null.
 * - Design influences live in `influences`, never in `nago`. An influence is never
 *   displayed in-world as the Nago greeting (`displayInWorld: false`).
 * - No remote assets, invented lexical forms, glyphs, pronunciations, signs,
 *   or historical symbols without a source + review note.
 */
window.UMADA_NAGO_IN_PLACE = {
  schemaVersion: "0.1",
  id: "nago-in-place/agege-market/welcome",
  status: "design exploration",

  greeting: {
    // Fields kept from the handoff's suggested model, unchanged in meaning.
    gloss: "welcome",
    nagoForm: null,
    nagoScript: null,
    nagoPronunciation: null,
    signedMedia: null,
    designInfluence: "Yoruba opened the design inquiry",
    status: "original Nago form in development",
    context: "Agege bread market, before the blast",

    // Original Nago form: one entry per modality. `value` stays null until approved.
    nago: {
      written: {
        value: null, script: null,
        status: "in development",
        statusLabel: "Nago greeting · original word and script in development.",
        approvedBy: null, reviewNote: null
      },
      spoken: {
        value: null, audio: null, captions: null, transcript: null,
        status: "in development",
        statusLabel: "Nago pronunciation in development.",
        approvedBy: null, reviewNote: null
      },
      signed: {
        value: null, media: null, captions: null, description: null,
        status: "in development",
        statusLabel: "Nago signed form in development.",
        developmentNote: "Will be developed as a visual language with its own grammar, led by Deaf signers.",
        approvedBy: null, reviewNote: null
      }
    },

    // Design influences: recorded, credited, never rendered as the Nago greeting.
    influences: [
      {
        source: "Yoruba",
        role: "Opened the design inquiry. An influence and starting point, not the final Nago wording.",
        displayInWorld: false
      }
    ]
  },

  scene: {
    name: "Agege bread market",
    time: "Before the blast",
    relationToNago: "Connected to Nago's history. Not confirmed as Nago's origin.",
    inscriptionAnchor: "Centre of the main market awning",
    inscriptionState: "Design placeholder: no Nago text or glyph is shown",
    description:
      "A market lane in morning coastal light. A woven, sand-coloured awning with a clay edge stretches over a bread stall. " +
      "Rounded loaves sit in stacks on woven trays along the clay counter. Two people stand at the stall and a third carries a tray down the lane. " +
      "Stalls and the sea line sit further back. A paper placard hangs from the middle of the awning. It is marked " +
      "“Design placeholder” and “Nago greeting · form in development”, and its centre is deliberately blank."
  },

  // Each statement carries its source layer so history, influence, and invention never blur.
  sourceLayers: [
    {
      layer: "UMADA canon",
      statement: "The bread culture of the corridor carries a Nigerian-diaspora Agege-bread influence.",
      status: "LOCKED", ref: "00_governance/CANON_STATUS.md"
    },
    {
      layer: "UMADA canon",
      statement: "Nago is a multimodal language: spoken, signed, sung, tactile, visual, carved, programmable. No modality is secondary.",
      status: "LOCKED", ref: "00_governance/CANON_STATUS.md"
    },
    {
      layer: "This scene (design exploration)",
      statement: "The welcome appears at the Agege bread market before the blast. The market is connected to Nago's history, not confirmed as its origin.",
      status: "EMERGING", ref: "HANDOFF.md"
    },
    {
      layer: "Design influence",
      statement: "Yoruba opened the design inquiry. Nago will have its own word, script, pronunciation, and signed form.",
      status: "influence", ref: "HANDOFF.md"
    },
    {
      layer: "Real-world reference",
      statement: "Agege bread is a real bread tradition. Any further historical detail shown in the world needs research and review first.",
      status: "awaiting research", ref: null
    }
  ],

  modes: [
    {
      id: "written", label: "Written",
      heading: "Written form",
      status: "In development",
      primary: "Nago greeting · original word and script in development.",
      body: [
        "No Nago text or glyph is shown. The word and its script are still being developed and have not been approved.",
        "English gloss, for orientation only: “welcome”."
      ],
      placeholder: "Space reserved for the approved Nago word and script."
    },
    {
      id: "voice", label: "Voice",
      heading: "Spoken form",
      status: "In development",
      primary: "Nago pronunciation in development.",
      body: [
        "No audio exists yet, and none is synthesized here. A spoken form will be added once it is established.",
        "When audio arrives, it will ship with captions and a written transcription."
      ],
      placeholder: "No audio. Nothing will play."
    },
    {
      id: "signed", label: "Signed",
      heading: "Signed form",
      status: "In development",
      primary: "Nago signed form in development.",
      body: [
        "Nago’s signed form will be developed as a visual language with its own grammar, led by Deaf signers.",
        "No handshapes, gestures, or signing avatar are shown. Future signed media will include captions and a written description, and will account for signers with limited hand mobility."
      ],
      placeholder: "No signed media yet."
    },
    {
      id: "context", label: "Context",
      heading: "Where you are",
      status: "Design exploration",
      primary: "The Agege bread market, before the blast.",
      body: [
        "This market is connected to Nago’s history. It is not confirmed as Nago’s origin.",
        "Yoruba is a design influence and the starting point of this inquiry. Nago takes its own form."
      ],
      placeholder: null
    }
  ],

  placeholderReason:
    "The awning carries a design placeholder, not a Nago inscription. Nago will have its own welcome word and script. " +
    "Until Kemi develops and approves that form, the space stays visibly empty so nothing invented is mistaken for the real language."
};
