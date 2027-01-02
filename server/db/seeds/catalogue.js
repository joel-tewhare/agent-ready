const products = [
  {
    id: 'linen-001',
    slug: 'relaxed-linen-shirt',
    name: 'Relaxed linen shirt',
    colour: 'Olive',
    price_nzd: 129,
    material: 'Linen',
    fit: 'Relaxed',
    description:
      'A breathable shirt with a dropped shoulder and an easy hem, cut for warm days.',
    cloth: '#6b6a45',
  },
  {
    id: 'trouser-001',
    slug: 'everyday-trousers',
    name: 'Everyday trousers',
    colour: 'Stone',
    price_nzd: 149,
    material: 'Cotton twill',
    fit: 'Straight',
    description:
      'A quiet straight trouser with a soft waist and enough structure for daily wear.',
    cloth: '#b7aa96',
  },
  {
    id: 'tee-001',
    slug: 'studio-tee',
    name: 'Studio tee',
    colour: 'Ivory',
    price_nzd: 69,
    material: 'Organic cotton',
    fit: 'Regular',
    description: 'A dense cotton tee with a clean neckline and a slightly longer body.',
    cloth: '#e6dccb',
  },
  {
    id: 'jacket-001',
    slug: 'field-jacket',
    name: 'Field jacket',
    colour: 'Ink',
    price_nzd: 220,
    material: 'Cotton canvas',
    fit: 'Regular',
    description:
      'A light canvas jacket with patch pockets and a collar that sits close without stiffness.',
    cloth: '#2f3330',
  },
  {
    id: 'dress-001',
    slug: 'wrap-dress',
    name: 'Wrap dress',
    colour: 'Clay',
    price_nzd: 189,
    material: 'Washed linen',
    fit: 'Wrap',
    description:
      'A midi wrap dress with a self belt and a skirt that moves without clinging.',
    cloth: '#a56b52',
  },
]

const sizes = ['XS', 'S', 'M', 'L', 'XL']

export async function seed(knex) {
  await knex('handoffs').del()
  await knex('evidence').del()
  await knex('activity').del()
  await knex('sessions').del()
  await knex('operator_credentials').del()
  await knex('inventory').del()
  await knex('products').del()

  await knex('products').insert(products)

  const inventory = []
  for (const product of products) {
    for (const size of sizes) {
      let quantity = 4
      if (product.id === 'linen-001' && size === 'XS') quantity = 0
      if (product.id === 'jacket-001' && size === 'L') quantity = 0
      if (product.id === 'dress-001' && size === 'XL') quantity = 0
      inventory.push({ product_id: product.id, size, quantity })
    }
  }

  await knex('inventory').insert(inventory)
}
