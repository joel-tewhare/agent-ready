import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="page">
      <h1>This page is not in the shop</h1>
      <p>
        <Link to="/shop">Return to the collection</Link>
      </p>
    </section>
  )
}
