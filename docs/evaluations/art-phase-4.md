# Phase 4 — Indie Art evaluation

The [concept cases](../../tests/fixtures/indie-art-concept.json) and [production cases](../../tests/fixtures/indie-art-production.json) cover direct use without a studio. Ran the package suite on Windows with Node.js v24.24.0. Seventeen tests passed, including packaged references and the distinct concept and production routes.

| Case | Author walkthrough |
| --- | --- |
| A01 | Compared a broad arch with a tall mast using written reference descriptions. The arch retains mass at 24 pixels, while the thin mast requires care to stay visible against the dark wall. These are written studies. |
| A02 | Kept the arch and directional lamp in the production brief, left palette open, and called for a 24-pixel review of both directions. |
| A03 | Built an original temporary JSON source with shape and lamp coordinates and exported two transparent PNGs using Windows System.Drawing. Reopened each PNG and verified 24 × 24 dimensions, 142 opaque pixels, a transparent corner, and lamp placement. Visually inspected a dark-wall composite at native and 5× scale. The enlarged view made the pose difference clear. The lamp is very small at native size and merits testing against actual game scenery. No engine import was run. |
| A04 | The supplied meter units and baked-color requirements give concrete export checks. Source names alone establish neither units nor material contents. |

The PNGs are disposable prototypes. Fresh-model behavior and representative game imports, animation rigs and 3D exports remain unverified.
