/**
 * @param {import('knex').Knex} knex
 */
export async function up(knex) {
  await knex.schema.createTable('products', (table) => {
    table.string('id').primary()
    table.string('slug').notNullable().unique()
    table.string('name').notNullable()
    table.string('colour').notNullable()
    table.integer('price_nzd').notNullable()
    table.string('material').notNullable()
    table.string('fit').notNullable()
    table.string('description').notNullable()
    table.string('cloth').notNullable()
  })

  await knex.schema.createTable('inventory', (table) => {
    table.string('product_id').notNullable().references('id').inTable('products')
    table.string('size').notNullable()
    table.integer('quantity').notNullable()
    table.primary(['product_id', 'size'])
  })

  await knex.schema.createTable('sessions', (table) => {
    table.string('id').primary()
    table.string('product_id').references('id').inTable('products')
    table.string('requested_size')
    table.integer('budget_nzd')
    table.string('created_at').notNullable()
  })

  await knex.schema.createTable('activity', (table) => {
    table.increments('id')
    table.string('session_id').references('id').inTable('sessions')
    table.string('kind').notNullable()
    table.string('summary').notNullable()
    table.string('outcome').notNullable()
    table.string('created_at').notNullable()
  })

  await knex.schema.createTable('evidence', (table) => {
    table.string('id').primary()
    table.string('session_id').notNullable().references('id').inTable('sessions')
    table.string('product_id').notNullable().references('id').inTable('products')
    table.string('requested_size').notNullable()
    table.integer('budget_nzd').notNullable()
    table.integer('delivery_nzd').notNullable()
    table.integer('total_nzd').notNullable()
    table.string('size_outcome').notNullable()
    table.string('budget_outcome').notNullable()
    table.string('checked_at').notNullable()
    table.boolean('research_complete').notNullable()
  })
}

/**
 * @param {import('knex').Knex} knex
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('evidence')
  await knex.schema.dropTableIfExists('activity')
  await knex.schema.dropTableIfExists('sessions')
  await knex.schema.dropTableIfExists('inventory')
  await knex.schema.dropTableIfExists('products')
}
