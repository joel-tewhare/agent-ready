/**
 * @param {import('knex').Knex} knex
 */
export async function up(knex) {
  if (!(await knex.schema.hasTable('demonstration_clients'))) {
    await knex.schema.createTable('demonstration_clients', (table) => {
      table.string('id').primary()
      table.string('secret_hash').notNullable()
      table.string('created_at').notNullable()
    })
  }

  if (!(await knex.schema.hasTable('operator_credentials'))) {
    await knex.schema.createTable('operator_credentials', (table) => {
      table.string('id').primary()
      table.string('token_hash').notNullable().unique()
      table
        .string('client_id')
        .notNullable()
        .references('id')
        .inTable('demonstration_clients')
      table.string('scopes').notNullable()
      table.string('expires_at').notNullable()
      table.string('created_at').notNullable()
    })
  }

  if (!(await knex.schema.hasColumn('sessions', 'credential_id'))) {
    await knex.schema.alterTable('sessions', (table) => {
      table.string('credential_id')
    })
  }

  if (!(await knex.schema.hasTable('handoffs'))) {
    await knex.schema.createTable('handoffs', (table) => {
      table.string('id').primary()
      table.string('token_hash').notNullable().unique()
      table.string('session_id').notNullable().references('id').inTable('sessions')
      table.string('evidence_id').references('id').inTable('evidence')
      table.string('purpose').notNullable()
      table.string('expires_at').notNullable()
      table.string('created_at').notNullable()
    })
  }
}

/**
 * @param {import('knex').Knex} knex
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('handoffs')
  await knex.schema.alterTable('sessions', (table) => {
    table.dropColumn('credential_id')
  })
  await knex.schema.dropTableIfExists('operator_credentials')
  await knex.schema.dropTableIfExists('demonstration_clients')
}
