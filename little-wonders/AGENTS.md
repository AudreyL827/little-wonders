# Little Wonders creative-coding style lock

Read style.json and fibre-engine.js before creating any scene. Treat this directory as a visual design system. Keep the source v6.1 animation separately as a reference, not a template for its story. Never alter the locked palette, directional-fibre generator, explicit alpha feathering, star style, logical dimensions or export baseline merely to build a different scene. Propose a versioned change before changing them.

Every episode is an ORIGINAL little story: ordinary object + quiet motion + one magical transformation + delicate emotional payoff. Make new shapes, camera framing, choreography and particle behavior per episode. Do not copy the reference creator's characters, specific sequences, or soundtrack. The attached rain study defines the material and animation grammar, not a requirement to reproduce any other creator's composition.

Use Canvas 2D native logical coordinates and cache material sprites once, with shape(w,h,path,options). Use explicit alpha feathering, not CSS/Canvas filter blur, to prevent Safari/embedded-renderer differences. No flat white vector shapes: they become textured masks. All particles/timing must use a deterministic seeded RNG and absolute time; keep scene drawing independent of wall-clock speed. Use time-based easing, local damped recoil, micro motion, and a brief settle after the transformation. Keep animation pacing around 7–10 seconds, but vary the timing when concept requires it.

Keep sound design original and integrated with the action when requested. Use quiet ambience through the transition, a gently pitched magical transient, and a tiny end glint. Sound generation is optional; the material example is silent.

Before delivery:
- Compare grayscale/blue palette and texture with the approved source.
- Inspect the actual frame at idle, impact and settled time; avoid hard sprite edges or rectangular halos.
- Verify on browser or explicitly disclose where browser validation was unavailable.
- Render native 1440×1920 at 60 fps with texture-preserving encoding (CRF 12, tune grain) or better.
- If memory limits arise, batch frame ranges independently; join at exact times.
- Do not add a title, watermark or decorative text inside the animation unless requested.
