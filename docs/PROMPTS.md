# PROMPTS.md

This document contains precise prompts for Tirion across all implementation phases.

---

## Phase 1: Target Setup, Sonar Workflow & First Issue End-to-End
**Prompt to paste into Tirion:**
```
Plan first, then implement. Set up the target repository in `target/` (tkrotoff/fetch or similar TypeScript project), ensure its unit tests pass with `npm test`, and create a SonarQube configuration file (`sonar-project.properties`) as well as a GitHub Actions workflow in `.github/workflows/sonar.yml` that runs a SonarQube Cloud scan. Build a baseline orchestrator module in `src/config.ts` and `src/agents/campaigner.ts` that can fetch an open issue or rule category, create a Git branch `nightshift/issue-1`, run `tirion --prompt` to fix a sample Sonar issue, commit the change, and verify that tests still pass. Keep SonarQube checks passing.
```

---

## Phase 2: Queue Loop with Checkpoints & Pull-the-Plug Resume
**Prompt to paste into Tirion:**
```
Plan first, then implement. Build the queue loop and persistent state manager in `src/state/` and `src/agents/fixer.ts`. The orchestrator must save progress (branch, current step, verdict) to disk (`state/progress.json`) after every step per issue so that if interrupted, it resumes instantly from the exact last saved step without redoing finished work (pull-the-plug test). Ensure all operations are idempotent (checking if branch or fix already exists). Write unit tests in `tests/state.test.ts` for resume logic and state persistence. Keep all tests passing.
```

---

## Phase 3: Skeptic, Judge & Reporter Agents
**Prompt to paste into Tirion:**
```
Plan first, then implement. Implement the Skeptic agent (`src/agents/skeptic.ts`), Judge agent (`src/agents/judge.ts`), and Reporter agent (`src/agents/reporter.ts`). 
- The Skeptic uses a different model/prompt approach to read the diff and write adversarial unit tests (adding test files only, never editing source code), then runs them.
- The Judge merges into the integration branch only if existing tests pass, the Skeptic's adversarial tests do not break the fix, the target Sonar issue is resolved, no new issues appear, and the quality gate passes; otherwise it rejects with a clear reason.
- The Reporter writes an honest morning report to `reports/morning-report.md` detailing what was fixed, rejected, and any resume events.
Write comprehensive tests and verify everything.
```

---

## Phase 4: README, Polish, Logging & Dry Run
**Prompt to paste into Tirion:**
```
Plan first, then review and polish. Create a professional `README.md` explaining what the agents do, how to run them, instructions for the 6-hour unattended run, and listing tools used. Ensure timestamped run logs are written to `runs/` and committed. Run a complete dry run of the orchestrator to verify smooth agent handoffs, idempotent execution, and robust error handling. Verify that SonarQube quality gate rules pass successfully.
```
