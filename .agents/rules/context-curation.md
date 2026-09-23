# Context Curation and Grounding Rule

## 1. Curate `.context/` Documents
Whenever you solve a tricky bug, resolve an edge case, or make an architectural decision:
- **Tricky bugs & pitfalls**: Append 2–3 concise lines directly to `.context/gotchas.md` specifying the pitfall, cause, and preventative rule.
- **Architectural decisions**: Append 2–3 concise lines to `.context/decisions/` (either in `README.md` or a dated entry) recording the context, the decision made, and the rationale.
- Keep all additions succinct, actionable, and focused on preventing regressions.

## 2. Reference Context for Implementations
- When asked to reference context (e.g., `"Check .context/api-patterns.md and implement..."` or when working on features documented in `.context/`):
  1. Inspect the referenced file in `.context/` before writing any code.
  2. Adhere strictly to the established patterns, security boundaries, and database/API conventions documented there.
  3. Ensure no architectural contradictions are introduced.
