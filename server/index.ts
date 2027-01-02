import connection from './db/connection.ts'
import server from './server.ts'
import { ensureDemoClient } from './auth/demo-client.ts'

const PORT = process.env.PORT || 3000

async function start() {
  await connection.migrate.latest()
  const products = await connection('products').count({ count: '*' }).first()
  if (!products || Number(products.count) === 0) {
    await connection.seed.run()
  }
  await ensureDemoClient()

  server.listen(Number(PORT), '127.0.0.1', () => {
    // eslint-disable-next-line no-console
    console.log('Server listening on port', PORT)
  })
}

start().catch((error) => {
  console.error(error)
  process.exit(1)
})
