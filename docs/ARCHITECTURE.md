# Architecture Overview

## Design & 5-Agent Flow

This prototype defines a multi-agent orchestration pipeline using Omega (`@future-agi/omega`) consisting of five core agents:

1. **Campaigner**: Pulls open issues from the SonarQube API using `SONAR_TOKEN`.
2. **Fixer**: Analyzes the issue, creates a dedicated git branch, and invokes `tirion --prompt` to generate the fix.
3. **Skeptic**: Reviews the code diff for potential edge cases, failure modes, and security flaws.
4. **Judge**: Evaluates whether the proposed fix meets quality thresholds and whether the Skeptic's feedback requires modifications.
5. **Reporter**: Synthesizes findings, agent states, and review results into `reports/morning.md`.

## Handoff Mechanism

Agents pass structured state payloads sequentially via in-memory workflow contexts, persisted checkpoints, and asynchronous run streams.

## State & Resume

- Execution checkpoints and step states are logged to `runs/state.json` after each agent completes.
- If interrupted, the workflow reads the state file to resume from the last completed step without duplicating work.

## Mermaid Flow Diagram

```mermaid
graph TD
    A[Campaigner: Fetch Issues] --> B[Fixer: Create Branch & Fix]
    B --> C[Skeptic: Review Diff & Edge Cases]
    C --> D[Judge: Evaluate Quality]
    D --> E[Reporter: Write reports/morning.md]
```
