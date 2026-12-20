# Source and export

## Prepare the source

- Identify origin, modifications and usage terms for external inputs. If permission is unresolved, flag the affected asset before delivery or integration that requires those rights. Record generated inputs where required by the project or meaningful to provenance.
- For a family, inspect related assets for scale, proportions, value range, padding, alignment, and apparent weight in motion. Use the approved family example as the comparison. Record material departures before batch production.
- Preserve the data future edits depend on, such as layers, curves, rigs, materials, geometry, or procedural settings. Save or verify the editable source separately when the target export flattens or bakes that data.

## Reopen the export

| Artifact | Representative checks |
| --- | --- |
| Sprite, texture or UI art | Pixel dimensions and active bounds, alpha and edge behavior on the target background, pivot and padding against neighboring frames, filtering and readability at target size |
| Model, material or rig | Units and orientation, transform or pivot, geometry and normals, material and texture references, deformation in representative poses, animation clips and naming |
| Animation or VFX | Timing, direction, loop or end behavior, attachment alignment, and readability across realistic backgrounds or overlapping effects |

Choose the relevant checks and use the project's actual requirements. Compare source and exported result where information can be lost. When integration is in scope, import the actual file and inspect placement, settings, and behavior in the consuming context. A file inspection establishes properties of the export. Report import and runtime checks separately, with the reason for any gap.
