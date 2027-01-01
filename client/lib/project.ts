export const projectIntro = {
  title: 'Agent-Ready',
  body: 'This project considers what the rise of AI agents means for a user’s frontend experience and explores ways that websites could make the most of it, using our fictional clothing retailer as an example.',
}

export const contextOverviews = [
  {
    id: 'direct',
    name: 'Direct',
    explanation:
      'Visiting a website independently through its conventional frontend.',
  },
  {
    id: 'referred',
    name: 'Referred',
    explanation:
      'Website information tailored for external recommendations, such as AI-powered searches.',
  },
  {
    id: 'delegated',
    name: 'Delegated',
    explanation:
      'Websites provide capabilities and frontend components for agents acting on someone’s behalf.',
  },
  {
    id: 'mediated',
    name: 'Mediated',
    explanation:
      'Experiencing website-generated content within another application.',
  },
  {
    id: 'collaborative',
    name: 'Collaborative',
    explanation:
      'A hybrid frontend experience that combines conventional website interactions with information gathered by AI agents.',
  },
] as const
