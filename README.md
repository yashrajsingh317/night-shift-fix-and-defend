# Fix-and-Defend (unfinished)

Idea: AI agents fix SonarQube issues overnight, try to break each fix, and accept only fixes that pass.

## What exists
- A design: docs/ARCHITECTURE.md (planned, not implemented)
- A SonarQube Cloud scan of a copied sample app in target/
- src/workflow.js: a simulation with hardcoded data

## Status
| Part | Status |
|---|---|
| Campaigner, Fixer, Skeptic, Reporter | Simulated only |
| Judge | Planned |
| Omega integration | Not done |
| 6-hour run and pull-the-plug test | Not done |

Tests in target/ were failing at last check, and the quality gate had not passed.

Run the simulation: node src/workflow.js

AI tools used: Tirion with Gemini (code), Claude (planning and guidance), Antigravity (planning).
