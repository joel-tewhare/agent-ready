import { createRoutesFromElements, Route } from 'react-router'
import Layout from './components/Layout.tsx'
import CataloguePage from './components/CataloguePage.tsx'
import ProductPage from './components/ProductPage.tsx'
import EvidencePage from './components/EvidencePage.tsx'
import ContinuePage from './components/ContinuePage.tsx'
import ReviewPage from './components/ReviewPage.tsx'
import NotFoundPage from './components/NotFoundPage.tsx'

export default createRoutesFromElements(
  <Route element={<Layout />}>
    <Route index element={<CataloguePage />} />
    <Route path="products/:slug" element={<ProductPage />} />
    <Route path="evidence/:id" element={<EvidencePage />} />
    <Route path="continue/:sessionId" element={<ContinuePage />} />
    <Route path="review" element={<ReviewPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>,
)
