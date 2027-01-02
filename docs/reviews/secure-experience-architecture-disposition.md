# Review disposition

Work: secure-experience-architecture
Status: accepted
Related: docs/reviews/secure-experience-architecture.md, docs/plans/secure-experience-architecture.md, docs/architecture/system-model.md
Supersedes: none

The independent review in `docs/reviews/secure-experience-architecture.md` is preserved unchanged. This record captures the human disposition after the proportionality assessment.

## Accepted purpose

Corrections are required where implementation fails an explicitly accepted architectural contract. They are not required merely because a production application would expect stronger infrastructure.

## Dispositions

| Finding | Disposition |
|---------|-------------|
| 1. Vite serving of the demonstration secret and database | Correct. This undermines the accepted credential and authority boundary in the local demonstration environment. |
| 2. Demonstrated operator skips issued-credential enforcement | Correct. The bounded simulated operator must exercise the protected retailer operations with a verified operator credential. |
| 3. OpenAPI discovery does not determine invocation | Correct. The same bounded operator must genuinely consume the published capability contract. Do not introduce a general-purpose OpenAPI execution engine. |
| 4. Incomplete evidence negotiation | Bounded correction of the accepted negotiation behaviour. |
| 5. Guided views can keep showing research after failed revalidation | Bounded correction of accepted refusal and expiry states. |
| 6. Demonstration endpoint substitutes defaults for invalid input | Bounded correction of the accepted invalid-input invariant. |
| 7. Rate-limit map retains expired credential keys | Accepted residual limitation within the local demonstration scope. Not an outstanding obligation. |
| 8. Project Notes overclaim and omit proof | Bounded correction so notes match implemented and proved behaviour. |

## Preserve

Product intent, visual identities, the five experiences, simulated external environments, bearer-token continuation, and the script-free sandbox boundary remain accepted.

## Next

Clarify the living model only where needed, plan the bounded remediation, then implement, prove, and independently review before merge. Renewed findings are assessed against the accepted portfolio scope and this disposition.
