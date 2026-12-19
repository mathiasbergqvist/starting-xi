# Starting XI specifications

Status: project specifications updated for Milestone 2, 19 December 2026.

The [project plan](../../PROJECT_PLAN.md) sets milestone order and tracks progress. These specifications capture the behavior and boundaries that future work must account for. The [continuation guide](../CONTINUING.md) explains how to resume on a personal Mac, and [AGENTS.md](../../AGENTS.md) provides the entry point for coding assistants.

| Specification                   | Purpose                                                                    | Related milestones |
| ------------------------------- | -------------------------------------------------------------------------- | ------------------ |
| [Product](product.md)           | Game rules, spelling policy, UI expectations and acceptance cases          | All milestones     |
| [Architecture](architecture.md) | Current structure, module responsibilities and proposed server boundaries  | 2 and 6            |
| [Data](data.md)                 | Lineup integrity, API imports, curation and snapshot behavior              | 4 and 5            |
| [Delivery](delivery.md)         | Personal ownership, dependency independence, quality checks and deployment | 1 and 3            |

## How to use these files

- **Implemented** describes behavior found in the current code. Existing tests provide executable evidence for the cases they cover.
- **Confirmed** describes an agreed product or project requirement.
- **Planned** describes requirements for a future milestone; it does not mean the feature exists.
- **Proposed/open** describes a choice still to be made.

Use the plan for status, the specs for requirements, and the code/tests to verify implementation. If they disagree, identify the difference and resolve it in the scope of the current task. Preserve explicit user decisions and avoid presenting a proposal or known implementation limitation as a new agreed requirement.

When a decision is made, update the affected spec and the plan's open-decisions table together. Keep implementation details such as current player names in their data files rather than duplicating the lineup across documents.
