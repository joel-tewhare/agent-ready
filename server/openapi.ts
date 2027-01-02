const problem = {
  type: 'object',
  required: ['type', 'title', 'status', 'detail'],
  properties: {
    type: { type: 'string' },
    title: { type: 'string' },
    status: { type: 'integer' },
    detail: { type: 'string' },
  },
}

const product = {
  type: 'object',
  required: ['id', 'slug', 'name', 'colour', 'priceNzd', 'material', 'fit', 'description', 'cloth'],
  properties: {
    id: { type: 'string' },
    slug: { type: 'string' },
    name: { type: 'string' },
    colour: { type: 'string' },
    priceNzd: { type: 'integer' },
    material: { type: 'string' },
    fit: { type: 'string' },
    description: { type: 'string' },
    cloth: { type: 'string' },
  },
}

const availability = {
  type: 'object',
  required: ['productId', 'size', 'available', 'quantity', 'checkedAt', 'outcome'],
  properties: {
    productId: { type: 'string' },
    size: { type: 'string' },
    available: { type: ['boolean', 'null'] },
    quantity: { type: ['integer', 'null'] },
    checkedAt: { type: 'string' },
    outcome: { type: 'string', enum: ['matched', 'unmatched', 'unknown'] },
  },
}

const activityEvent = {
  type: 'object',
  required: ['id', 'sessionId', 'kind', 'summary', 'outcome', 'createdAt'],
  properties: {
    id: { type: 'integer' },
    sessionId: { type: ['string', 'null'] },
    kind: { type: 'string' },
    summary: { type: 'string' },
    outcome: { type: 'string' },
    createdAt: { type: 'string' },
  },
}

const evidence = {
  type: 'object',
  required: [
    'id',
    'sessionId',
    'productId',
    'requestedSize',
    'budgetNzd',
    'deliveryNzd',
    'totalNzd',
    'sizeOutcome',
    'budgetOutcome',
    'checkedAt',
    'researchComplete',
  ],
  properties: {
    id: { type: 'string' },
    sessionId: { type: 'string' },
    productId: { type: 'string' },
    requestedSize: { type: 'string' },
    budgetNzd: { type: 'integer' },
    deliveryNzd: { type: 'integer' },
    totalNzd: { type: 'integer' },
    sizeOutcome: { type: 'string', enum: ['matched', 'unmatched', 'unknown'] },
    budgetOutcome: { type: 'string', enum: ['matched', 'unmatched', 'unknown'] },
    checkedAt: { type: 'string' },
    researchComplete: { type: 'boolean' },
  },
}

const handoff = {
  type: 'object',
  required: ['token', 'expiresAt', 'purpose'],
  properties: {
    token: { type: 'string' },
    expiresAt: { type: 'string' },
    purpose: { type: 'string' },
  },
}

const session = {
  type: 'object',
  required: ['id', 'productId', 'requestedSize', 'budgetNzd', 'createdAt', 'credentialId'],
  properties: {
    id: { type: 'string' },
    productId: { type: ['string', 'null'] },
    requestedSize: { type: ['string', 'null'] },
    budgetNzd: { type: ['integer', 'null'] },
    createdAt: { type: 'string' },
    credentialId: { type: ['string', 'null'] },
  },
}

function jsonContent<T>(schema: T) {
  return { 'application/json': { schema } }
}

function problemResponse(description: string) {
  return {
    description,
    content: jsonContent(problem),
  }
}

export type OpenApiOperation = {
  operationId?: string
  security?: unknown
  requestBody?: {
    required?: boolean
    content?: Record<
      string,
      {
        schema?: {
          required?: string[]
          properties?: Record<string, unknown>
        }
      }
    >
  }
  [key: string]: unknown
}

export type OpenApiDocument = {
  paths: Record<string, Record<string, OpenApiOperation>>
}

export const retailerOpenApi = {
  openapi: '3.1.0',
  info: {
    title: 'Form & Field retailer capabilities',
    version: '1.0.0',
    description:
      'Public catalogue operations and protected research operations for the Form & Field demonstration.',
  },
  servers: [{ url: '/' }],
  paths: {
    '/api/v1/products': {
      get: {
        operationId: 'listProducts',
        summary: 'List the public catalogue',
        security: [],
        responses: {
          '200': {
            description: 'Catalogue products',
            content: jsonContent({
              type: 'object',
              required: ['products'],
              properties: { products: { type: 'array', items: product } },
            }),
          },
        },
      },
    },
    '/api/v1/products/search': {
      get: {
        operationId: 'searchProducts',
        summary: 'Search the public catalogue',
        security: [],
        parameters: [
          {
            name: 'q',
            in: 'query',
            schema: { type: 'string', maxLength: 80 },
          },
        ],
        responses: {
          '200': {
            description: 'Matching products',
            content: jsonContent({
              type: 'object',
              required: ['products'],
              properties: { products: { type: 'array', items: product } },
            }),
          },
        },
      },
    },
    '/api/v1/products/{slug}': {
      get: {
        operationId: 'getProduct',
        summary: 'Retrieve one public product',
        security: [],
        parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': {
            description: 'Product and inventory',
            content: jsonContent({
              type: 'object',
              required: ['product', 'inventory'],
              properties: {
                product,
                inventory: {
                  type: 'array',
                  items: {
                    type: 'object',
                    required: ['size', 'quantity'],
                    properties: {
                      size: { type: 'string' },
                      quantity: { type: 'integer' },
                    },
                  },
                },
              },
            }),
          },
          '404': problemResponse('Unknown product'),
        },
      },
    },
    '/api/v1/research/availability': {
      post: {
        operationId: 'checkAvailability',
        summary: 'Check size availability for ordinary shopping',
        security: [],
        requestBody: {
          required: true,
          content: jsonContent({
            type: 'object',
            required: ['productId', 'size'],
            properties: {
              productId: { type: 'string', maxLength: 40 },
              size: { type: 'string', maxLength: 8 },
            },
          }),
        },
        responses: {
          '200': {
            description: 'Availability result',
            content: jsonContent({
              type: 'object',
              required: ['result', 'summary'],
              properties: {
                result: availability,
                summary: { type: 'string' },
              },
            }),
          },
          '400': problemResponse('Invalid availability check'),
        },
      },
    },
    '/api/v1/operator/token': {
      post: {
        operationId: 'issueOperatorCredential',
        summary: 'Issue a short-lived operator credential',
        security: [],
        requestBody: {
          required: true,
          content: jsonContent({
            type: 'object',
            required: ['clientId', 'clientSecret'],
            properties: {
              clientId: { type: 'string' },
              clientSecret: { type: 'string' },
            },
          }),
        },
        responses: {
          '200': {
            description: 'Scoped operator credential',
            content: jsonContent({
              type: 'object',
              required: ['tokenType', 'accessToken', 'expiresAt', 'scopes'],
              properties: {
                tokenType: { type: 'string' },
                accessToken: { type: 'string' },
                expiresAt: { type: 'string' },
                scopes: { type: 'array', items: { type: 'string' } },
              },
            }),
          },
          '401': problemResponse('Demonstration client credential refused'),
          '429': problemResponse('Credential issuance is temporarily bounded'),
        },
      },
    },
    '/api/v1/research/run': {
      post: {
        operationId: 'runResearch',
        summary: 'Run delegated research',
        security: [{ operatorCredential: ['research:run'] }],
        requestBody: {
          required: true,
          content: jsonContent({
            type: 'object',
            required: ['query', 'size', 'budgetNzd'],
            properties: {
              query: { type: 'string', maxLength: 80 },
              size: { type: 'string', enum: ['XS', 'S', 'M', 'L', 'XL'] },
              budgetNzd: { type: 'integer', minimum: 1, maximum: 1000 },
            },
          }),
        },
        responses: {
          '200': {
            description: 'Research completed with no matching product',
            content: jsonContent({
              type: 'object',
              required: ['sessionId', 'evidenceId', 'products', 'handoff', 'message'],
              properties: {
                sessionId: { type: 'string' },
                evidenceId: { type: 'null' },
                products: { type: 'array', items: product },
                handoff,
                message: { type: 'string' },
              },
            }),
          },
          '201': {
            description: 'Research outcomes and handoff',
            content: jsonContent({
              type: 'object',
              required: [
                'sessionId',
                'evidence',
                'product',
                'availability',
                'activity',
                'handoff',
              ],
              properties: {
                sessionId: { type: 'string' },
                evidence,
                product,
                availability,
                activity: { type: 'array', items: activityEvent },
                handoff,
              },
            }),
          },
          '400': problemResponse('Invalid research request'),
          '401': problemResponse('Missing or expired credential'),
          '403': problemResponse('Insufficient scope'),
          '429': problemResponse('Automated research is temporarily bounded'),
        },
      },
    },
    '/api/v1/research/sessions/{id}': {
      get: {
        operationId: 'getResearchSession',
        summary: 'Read one research session',
        security: [{ operatorCredential: ['research:read'] }, { handoff: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': {
            description: 'Session record',
            content: jsonContent({
              type: 'object',
              required: ['session', 'product', 'activity'],
              properties: {
                session,
                product: { anyOf: [product, { type: 'null' }] },
                activity: { type: 'array', items: activityEvent },
              },
            }),
          },
          '401': problemResponse('Missing authority'),
          '403': problemResponse('Unrelated record'),
          '404': problemResponse('Unknown session'),
        },
      },
    },
    '/api/v1/research/activity': {
      get: {
        operationId: 'listSessionActivity',
        summary: 'Read activity for one authorised session',
        security: [{ operatorCredential: ['research:read'] }, { handoff: [] }],
        parameters: [
          { name: 'sessionId', in: 'query', required: true, schema: { type: 'string' } },
        ],
        responses: {
          '200': {
            description: 'Session activity',
            content: jsonContent({
              type: 'object',
              required: ['activity'],
              properties: { activity: { type: 'array', items: activityEvent } },
            }),
          },
          '400': problemResponse('Session required'),
          '401': problemResponse('Missing authority'),
          '403': problemResponse('Unrelated record'),
          '404': problemResponse('Unknown session'),
        },
      },
    },
    '/api/v1/evidence/{id}': {
      get: {
        operationId: 'getEvidence',
        summary: 'Read one evidence record as JSON or HTML',
        security: [{ operatorCredential: ['research:read'] }, { handoff: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'Accept', in: 'header', schema: { type: 'string' } },
        ],
        responses: {
          '200': {
            description: 'Negotiated evidence representation',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['evidence', 'product', 'currentAvailability', 'historical'],
                  properties: {
                    evidence,
                    product,
                    currentAvailability: { anyOf: [availability, { type: 'null' }] },
                    historical: { type: 'boolean' },
                  },
                },
              },
              'text/html': {
                schema: { type: 'string' },
              },
            },
          },
          '401': problemResponse('Missing authority'),
          '403': problemResponse('Unrelated record'),
          '404': problemResponse('Unknown evidence'),
          '406': problemResponse('Unsupported representation'),
        },
      },
    },
  },
  components: {
    securitySchemes: {
      operatorCredential: {
        type: 'http',
        scheme: 'bearer',
      },
      handoff: {
        type: 'http',
        scheme: 'bearer',
      },
    },
  },
}

export function findOperation(
  document: { paths?: Record<string, Record<string, OpenApiOperation> | undefined> },
  operationId: string,
) {
  for (const [path, methods] of Object.entries(document.paths ?? {})) {
    for (const [method, operation] of Object.entries(methods ?? {})) {
      if (operation?.operationId === operationId) {
        return { path, method: method.toUpperCase(), operation }
      }
    }
  }
  return null
}

export function requiredJsonFields(operation: OpenApiOperation) {
  return operation.requestBody?.content?.['application/json']?.schema?.required ?? []
}
