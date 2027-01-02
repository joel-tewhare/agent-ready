import { DEMO_CLIENT_ID, getDemoClientSecret } from '../auth/demo-client.ts'
import {
  findOperation,
  requiredJsonFields,
  type OpenApiDocument,
  type OpenApiOperation,
} from '../openapi.ts'

function retailerOrigin() {
  return (
    process.env.AGENT_READY_RETAILER_ORIGIN ??
    `http://127.0.0.1:${process.env.PORT || 3000}`
  )
}

function jsonHeaders(extra: Record<string, string> = {}) {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...extra,
  }
}

function operationRequires(operation: OpenApiOperation, fields: string[]) {
  const required = requiredJsonFields(operation)
  return fields.every((field) => required.includes(field))
}

function researchUsesOperatorCredential(operation: OpenApiOperation) {
  if (!Array.isArray(operation.security)) return false
  return operation.security.some(
    (entry) =>
      entry &&
      typeof entry === 'object' &&
      Array.isArray((entry as { operatorCredential?: unknown }).operatorCredential) &&
      (entry as { operatorCredential: string[] }).operatorCredential.includes('research:run'),
  )
}

async function readJson(response: Response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

export async function loadCapabilityContract(): Promise<OpenApiDocument> {
  const response = await fetch(`${retailerOrigin()}/openapi.json`, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error('The published capability contract could not be read.')
  }
  return (await response.json()) as OpenApiDocument
}

async function invokePublished(
  path: string,
  method: string,
  options: { headers?: Record<string, string>; body?: unknown },
) {
  if (path.includes('{')) {
    throw new Error('The bounded operator cannot invoke a templated path.')
  }
  return fetch(`${retailerOrigin()}${path}`, {
    method,
    headers: jsonHeaders(options.headers),
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })
}

export async function runDelegatedResearch(input: {
  query: string
  size: string
  budgetNzd: number
}) {
  const contract = await loadCapabilityContract()
  const issue = findOperation(contract, 'issueOperatorCredential')
  const research = findOperation(contract, 'runResearch')
  if (
    !issue ||
    !research ||
    issue.method !== 'POST' ||
    research.method !== 'POST' ||
    !operationRequires(issue.operation, ['clientId', 'clientSecret']) ||
    !operationRequires(research.operation, ['query', 'size', 'budgetNzd']) ||
    !researchUsesOperatorCredential(research.operation)
  ) {
    throw new Error('The published contract does not describe the research operations.')
  }

  const issuedResponse = await invokePublished(issue.path, issue.method, {
    body: {
      clientId: DEMO_CLIENT_ID,
      clientSecret: getDemoClientSecret(),
    },
  })
  const issued = (await readJson(issuedResponse)) as {
    accessToken?: string
    tokenType?: string
  } | null
  if (!issuedResponse.ok || !issued?.accessToken) {
    throw new Error('The demonstration client credential was not accepted.')
  }

  const researchResponse = await invokePublished(research.path, research.method, {
    headers: { Authorization: `Bearer ${issued.accessToken}` },
    body: input,
  })
  const body = await readJson(researchResponse)
  if (!researchResponse.ok || !body) {
    throw new Error('The protected research operation could not be completed.')
  }

  return {
    status: researchResponse.status,
    body,
  }
}
