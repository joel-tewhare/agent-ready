import { DEMO_CLIENT_ID, getDemoClientSecret } from '../auth/demo-client.ts'
import { findDemoClient, issueOperatorCredential } from '../db/authority.ts'
import { hashSecret, secretsMatch } from '../auth/tokens.ts'
import { findOperation, retailerOpenApi } from '../openapi.ts'
import { persistResearch } from '../research-run.ts'

export async function loadCapabilityContract() {
  return retailerOpenApi
}

export async function runDelegatedResearch(input: {
  query: string
  size: string
  budgetNzd: number
}) {
  const contract = await loadCapabilityContract()
  const issue = findOperation('issueOperatorCredential')
  const research = findOperation('runResearch')
  const paths = contract.paths as Record<string, unknown>
  if (!issue || !research || !paths[issue.path] || !paths[research.path]) {
    throw new Error('The published contract does not describe the research operations.')
  }

  const client = await findDemoClient(DEMO_CLIENT_ID)
  const secret = getDemoClientSecret()
  if (
    !client ||
    client.secret_hash !== hashSecret(secret) ||
    !secretsMatch(secret, secret)
  ) {
    throw new Error('The demonstration client credential was not accepted.')
  }

  const issued = await issueOperatorCredential(DEMO_CLIENT_ID)
  const result = await persistResearch({
    credentialId: issued.id,
    query: input.query,
    size: input.size,
    budgetNzd: input.budgetNzd,
  })

  return {
    status: result.product ? 201 : 200,
    body: result.product
      ? {
          sessionId: result.sessionId,
          evidence: result.evidence,
          product: result.product,
          availability: result.availability,
          activity: result.activity,
          handoff: {
            token: result.handoff.token,
            expiresAt: result.handoff.expiresAt,
            purpose: result.handoff.purpose,
          },
        }
      : {
          sessionId: result.sessionId,
          evidenceId: null,
          products: result.matches,
          handoff: {
            token: result.handoff.token,
            expiresAt: result.handoff.expiresAt,
            purpose: result.handoff.purpose,
          },
          message: 'No product matched the research request.',
        },
    discovered: [issue.operation.operationId, research.operation.operationId],
  }
}
