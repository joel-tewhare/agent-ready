export const contexts = [
  {
    id: 'direct',
    name: 'Direct',
    summary: 'A person visits Form & Field independently and uses the shop.',
    environment: 'Simulated browser',
    honesty: 'Established retailer experience',
  },
  {
    id: 'referred',
    name: 'Referred',
    summary:
      'A person follows an external recommendation into a referral-aware shop.',
    environment: 'Simulated assistant',
    honesty: 'Simulated environment, established referral presentation',
  },
  {
    id: 'delegated',
    name: 'Delegated',
    summary:
      'An operator researches a product against explicit criteria on someone’s behalf.',
    environment: 'Simulated operator',
    honesty: 'Simulated environment, established retailer checks',
  },
  {
    id: 'mediated',
    name: 'Mediated',
    summary:
      'A person receives a Form & Field research note away from the shop.',
    environment: 'Simulated conversation',
    honesty: 'Simulated environment, established retailer representation',
  },
  {
    id: 'collaborative',
    name: 'Collaborative',
    summary:
      'A person returns to the shop with prepared research and can take over.',
    environment: 'Form & Field with session context',
    honesty: 'Established continuation, shown only with a real session',
  },
] as const

export type ContextId = (typeof contexts)[number]['id']

export function getContext(id: string | undefined) {
  return contexts.find((context) => context.id === id)
}
