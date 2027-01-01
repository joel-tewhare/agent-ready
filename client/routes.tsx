import { createRoutesFromElements, Navigate, Route } from 'react-router'
import Layout from './components/Layout.tsx'
import CataloguePage from './components/CataloguePage.tsx'
import ProductPage from './components/ProductPage.tsx'
import EvidencePage from './components/EvidencePage.tsx'
import ContinuePage from './components/ContinuePage.tsx'
import ReviewPage from './components/ReviewPage.tsx'
import NotFoundPage from './components/NotFoundPage.tsx'
import HomePage from './components/HomePage.tsx'
import PortfolioLayout from './components/PortfolioLayout.tsx'
import PortfolioNotesPage from './components/PortfolioNotesPage.tsx'
import ContextPage from './components/ContextPage.tsx'
import PreviewPage from './components/PreviewPage.tsx'

export default createRoutesFromElements(
  <>
    <Route index element={<HomePage />} />
    <Route element={<Layout />}>
      <Route path="shop" element={<CataloguePage />} />
      <Route
        path="products/:slug"
        element={<ProductPage collectionHref="/shop" />}
      />
      <Route path="evidence/:id" element={<EvidencePage />} />
      <Route path="continue/:sessionId" element={<ContinuePage />} />
      <Route path="review" element={<ReviewPage />} />
    </Route>
    <Route path="portfolio" element={<PortfolioLayout />}>
      <Route index element={<Navigate to="/" replace />} />
      <Route path="notes" element={<PortfolioNotesPage />} />
      <Route path="direct" element={<ContextPage />} />
      <Route path="direct/products/:slug" element={<ContextPage />} />
      <Route path="referred" element={<ContextPage />} />
      <Route path="referred/shop" element={<ContextPage />} />
      <Route path="referred/shop/products/:slug" element={<ContextPage />} />
      <Route path="delegated" element={<ContextPage />} />
      <Route path="mediated" element={<ContextPage />} />
      <Route path="collaborative" element={<ContextPage />} />
      <Route path="collaborative/collection" element={<ContextPage />} />
      <Route path="collaborative/products/:slug" element={<ContextPage />} />
    </Route>
    <Route path="preview/direct" element={<PreviewPage />} />
    <Route path="preview/referred" element={<PreviewPage />} />
    <Route path="preview/referred/shop" element={<PreviewPage />} />
    <Route
      path="preview/referred/shop/products/:slug"
      element={<PreviewPage />}
    />
    <Route path="preview/delegated" element={<PreviewPage />} />
    <Route path="preview/mediated" element={<PreviewPage />} />
    <Route path="preview/collaborative" element={<PreviewPage />} />
    <Route path="preview/collaborative/collection" element={<PreviewPage />} />
    <Route
      path="preview/collaborative/products/:slug"
      element={<PreviewPage />}
    />
    <Route path="*" element={<NotFoundPage />} />
  </>,
)
