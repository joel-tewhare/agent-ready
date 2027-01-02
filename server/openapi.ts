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
        responses: { '200': { description: 'Catalogue products' } },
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
        responses: { '200': { description: 'Matching products' } },
      },
    },
    '/api/v1/products/{slug}': {
      get: {
        operationId: 'getProduct',
        summary: 'Retrieve one public product',
        security: [],
        parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Product and inventory' },
          '404': { description: 'Unknown product' },
        },
      },
    },
    '/api/v1/research/availability': {
      post: {
        operationId: 'checkAvailability',
        summary: 'Check size availability for ordinary shopping',
        security: [],
        responses: { '200': { description: 'Availability result' } },
      },
    },
    '/api/v1/operator/token': {
      post: {
        operationId: 'issueOperatorCredential',
        summary: 'Issue a short-lived operator credential',
        security: [],
        responses: {
          '200': { description: 'Scoped operator credential' },
          '401': { description: 'Demonstration client credential refused' },
        },
      },
    },
    '/api/v1/research/run': {
      post: {
        operationId: 'runResearch',
        summary: 'Run delegated research',
        security: [{ operatorCredential: ['research:run'] }],
        responses: {
          '201': { description: 'Research outcomes and handoff' },
          '401': { description: 'Missing or expired credential' },
          '403': { description: 'Insufficient scope' },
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
          '200': { description: 'Session record' },
          '401': { description: 'Missing authority' },
          '403': { description: 'Unrelated record' },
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
          '200': { description: 'Session activity' },
          '401': { description: 'Missing authority' },
          '403': { description: 'Unrelated record' },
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
          '200': { description: 'Negotiated evidence representation' },
          '401': { description: 'Missing authority' },
          '403': { description: 'Unrelated record' },
          '406': { description: 'Unsupported representation' },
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

export function findOperation(operationId: string) {
  for (const [path, methods] of Object.entries(retailerOpenApi.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      if (operation.operationId === operationId) {
        return { path, method: method.toUpperCase(), operation }
      }
    }
  }
  return null
}
