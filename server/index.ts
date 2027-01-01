import connection from './db/connection.ts'
import server from './server.ts'

const PORT = process.env.PORT || 3000

async function start() {
  await connection.migrate.latest()
  const products = await connection('products').count({ count: '*' }).first()
  if (!products || Number(products.count) === 0) {
    await connection.seed.run()
  }

  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log('Server listening on port', PORT)
  })
}

start().catch((error) => {
  console.error(error)
  process.exit(1)
})
