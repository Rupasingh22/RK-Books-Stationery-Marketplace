import { Routes, Route } from 'react-router-dom'
import { EditorialHeader } from './components/common/EditorialHeader'
import { EditorialFooter } from './components/common/EditorialFooter'
import { CartDrawer } from './components/common/CartDrawer'
import { ToastNotification } from './components/common/ToastNotification'
import { ScrollToTop } from './components/common/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { ExplorePage } from './pages/ExplorePage'
import { CategoryPage } from './pages/CategoryPage'
import { BrandPage } from './pages/BrandPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CartPage } from './pages/CartPage'
import { WishlistPage } from './pages/WishlistPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-paper font-sans">
      <ScrollToTop />
      <EditorialHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/brand/:brandSlug" element={<BrandPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <EditorialFooter />
      <CartDrawer />
      <ToastNotification />
    </div>
  )
}

export default App
