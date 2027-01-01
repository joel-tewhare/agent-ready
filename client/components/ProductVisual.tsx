export default function ProductVisual({
  name,
  colour,
  cloth,
  large = false,
}: {
  name: string
  colour: string
  cloth: string
  large?: boolean
}) {
  return (
    <figure
      className={large ? 'product-visual product-visual-large' : 'product-visual'}
      style={{ ['--cloth' as string]: cloth }}
    >
      <div className="product-visual-cloth" aria-hidden="true" />
      <figcaption>
        {name} in {colour}
      </figcaption>
    </figure>
  )
}
