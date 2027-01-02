import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    env: {
      NODE_ENV: 'test',
      AGENT_READY_DEMO_CLIENT_SECRET: 'test-demo-client-secret',
    },
  },
})
