# Review

Work: secure-experience-architecture-parsing-confirmation  
Status: complete  
Related: `docs/briefs/agent-ready.md`, `docs/briefs/contextual-portfolio-experience.md`, `docs/briefs/project-entrance-and-experience-structure.md`, `docs/architecture/system-model.md`, `docs/plans/secure-experience-architecture-remediation.md`, `docs/closeouts/secure-experience-architecture-remediation.md`  
Supersedes: none

Reviewed: Bounded correction of the demonstration request-parsing mismatch identified by the independent remediation review, including uncommitted implementation, regression proof and Project Notes changes.  
Branch / base: `feat/secure-experience-architecture` — current working tree against branch HEAD, scoped by the accepted remediation disposition.  
Governing contracts loaded: Related artefacts above, `docs/investigations/secure-experience-architecture.md`, `docs/reviews/secure-experience-architecture.md`, `docs/reviews/secure-experience-architecture-disposition.md`, `docs/reviews/secure-experience-architecture-remediation.md`, `docs/reviews/secure-experience-architecture-remediation-disposition.md`.  
Methodology: `.agentic-v2/skills/review.md`, `.agentic-v2/methodology/workflow.md`, `.agentic-v2/methodology/human-authority.md`, `.agentic-v2/conventions/artefact-naming.md`.  
Existing proof: The remediation closeout records passing Vitest and live API checks, including refusal of the identified form-encoded request without research creation, successful valid research and omitted-field defaults. The regression assertions and corresponding implementation paths were independently inspected. Tests were not rerun.  
Reviewer: Independent Codex reviewer with no implementation history, using repository artefacts and working-tree evidence (read-only).

## Findings

None.

The accepted request-parsing correction is confirmed within the bounded local portfolio scope.

## Residual / exclusions

### Confirmation evidence

| Accepted correction | Independent assessment |
|---|---|
| Refuse non-empty requests with unsupported content types | Confirmed. `server/routes/demonstration.ts` checks positive content length or transfer encoding and refuses an unsupported media type with HTTP 400 before applying defaults or invoking delegated research. |
| Prevent the identified request from creating research records | Confirmed. The refusal returns before `runDelegatedResearch`. `server/routes/catalogue.test.ts:269–283` reproduces the form-encoded `size=nope&budgetNzd=-1` request and asserts HTTP 400 with unchanged session and evidence counts. |
| Preserve intentional omitted-field defaults | Confirmed. Defaults remain conditional on property absence. `server/routes/catalogue.test.ts:285–294` submits `{}` and asserts HTTP 201, the expected product and a handoff token. |
| Preserve valid JSON research | Confirmed. The existing JSON parser and valid-object path remain intact. `server/routes/catalogue.test.ts:423–428` exercises supplied valid JSON fields and expects successful research. |
| Preserve refusal of present invalid JSON input | Confirmed. Object-shape and field validation remain in place. `server/routes/catalogue.test.ts:244–267` checks explicit null, an array and an invalid size against unchanged research-record counts. |
| Avoid additional formats or broader request-processing infrastructure | Confirmed. The correction is local to the demonstration route. `server/server.ts` retains the existing JSON parser. No additional parser or dependency was introduced. |
| Keep Project Notes accurate | Confirmed. `client/components/PortfolioNotesPage.tsx:242–248` describes the unsupported-format refusal and absence of research records consistently with the inspected implementation and proof. |

The implementation directly addresses the previously identified distinction between an omitted-field request and an unsupported body skipped by JSON middleware. The regression test checks the persistence consequence alongside the response status.

The body-presence check uses HTTP framing metadata. A transfer-encoded request with zero payload and an unsupported content type may consequently be refused. The accepted omitted-field JSON scenario remains available. This distinction does not establish a mismatch with the accepted correction.

### Accepted residuals and scope

Finding 7 remains an accepted residual concerning expired limiter keys retained in process memory. The current correction does not falsify its disposition or create an outstanding obligation.

Previously accepted architectural decisions and other residual limitations remain unchanged. This confirmation does not reopen the operator architecture, handoff model, evidence negotiation, experience design or broader remediation work.

The review establishes correspondence between the bounded correction, its regression assertions and the accepted local contract. It does not provide production security assurance or independently reproduce the recorded runtime proof.

All earlier review and disposition artefacts remain preserved. No files were modified.

## Unresolved disposition

none