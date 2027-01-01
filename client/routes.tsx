import { createRoutesFromElements, Route } from 'react-router'
import Layout from './components/Layout.tsx'
import CataloguePage from './components/CataloguePage.tsx'
import ProductPage from './components/ProductPage.tsx'
import EvidencePage from './components/EvidencePage.tsx'
import ContinuePage from './components/ContinuePage.tsx'
import ReviewPage from './components/ReviewPage.tsx'
import NotFoundPage from './components/NotFoundPage.tsx'
import PortfolioLayout from './components/PortfolioLayout.tsx'
import PortfolioPage from './components/PortfolioPage.tsx'
import PortfolioNotesPage from './components/PortfolioNotesPage.tsx'
import ContextPage from './components/ContextPage.tsx'
import PreviewPage from './components/PreviewPage.tsx'

export default createRoutesFromElements(
  <>
    <Route element={<Layout />}>
      <Route index element={<CataloguePage />} />
      <Route path="products/:slug" element={<ProductPage />} />
      <Route path="evidence/:id" element={<EvidencePage />} />
      <Route path="continue/:sessionId" element={<ContinuePage />} />
      <Route path="review" element={<ReviewPage />} />
    </Route>
    <Route path="portfolio" element={<PortfolioLayout />}>
      <Route index element={<PortfolioPage />} />
      <Route path="notes" element={<PortfolioNotesPage />} />
      <Route path=":context" element={<ContextPage />} />
    </Route>
    <Route path="preview/:context" element={<PreviewPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </>,
)
