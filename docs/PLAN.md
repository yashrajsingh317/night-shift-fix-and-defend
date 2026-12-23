# PLAN.md

## Repository Candidates
1. **`tkrotoff/fetch`** (https://github.com/tkrotoff/fetch)
   - **License:** MIT License
   - **Size:** <200 lines of code, TypeScript, zero runtime dependencies.
   - **Test Suite:** Fast, runs in seconds using Jest or native test runner.
   - **Why candidate:** Perfect compact TypeScript target with clean codebase and plenty of minor code styling / modern JS modernization issues or code smells that SonarQube will flag.
2. **`chase-moskal/cynic`** (https://github.com/chase-moskal/cynic)
   - **License:** MIT License
   - **Size:** Small JS/TS testing framework.
   - **Why candidate:** Lightweight, easy to understand, clear test suite.
3. **`sporeball/tentamen`** (https://github.com/sporeball/tentamen)
   - **License:** MIT License
   - **Size:** Tiny JS testing framework (<50 source lines).
   - **Why candidate:** Extremely compact.

### Recommendation
We recommend **`tkrotoff/fetch`** because it is written entirely in TypeScript, has built-in test utilities, and offers a robust type system that provides excellent opportunities for SonarQube quality gate rule findings (such as code smells, unused variables, cognitive complexity, or type strictness issues).

---

## Repository Structure Confirmation
- **`src/`**: Orchestrator core (Campaigner, Fixer, Skeptic, Judge, Reporter, State manager).
- **`tests/`**: Unit tests for state machine, queue manager, and resume logic.
- **`target/`**: Houses the open-source target app (`tkrotoff/fetch`).
- **`runs/`**: Continuous execution run logs (committed).
- **`reports/`**: Morning summary reports.
- **`state/`**: Runtime progress files (gitignored).
- **`.github/workflows/`**: SonarQube Cloud scan workflow.

---

## Day-by-Day Plan (Dec 19 - Dec 23)
- **Day 1 (Dec 19):** Research, plan, write precise prompts in `PROMPTS.md`, clone target app into `target/`, initialize git structure, configure SonarQube Cloud and `.github/workflows/sonar.yml`.
- **Day 2 (Dec 20):** Implement Campaigner & Fixer agents (Phase 1 & Phase 2) with Tirion execution and pull-the-plug resume capability.
- **Day 3 (Dec 21):** Implement Skeptic (adversarial test writer) and Judge agents (Phase 3), integrating SonarQube checks and test validation.
- **Day 4 (Dec 22):** Implement Reporter agent, polishing logs, comprehensive end-to-end dry run (6+ hours simulation or fast run).
- **Day 5 (Dec 23):** Final verification, SonarQube quality gate passing on main, record 3-minute demo video, submit project.

---

## Open Questions for Hackathon Organizers
1. Is a submission repo containing our orchestrator in `src/` plus a copy of an open-source target app in `target/` acceptable as "started during the hackathon"?
2. What is the exact SonarQube Cloud setting (New Code definition) we should use so legacy issues do not fail the gate, and how do we configure it?
