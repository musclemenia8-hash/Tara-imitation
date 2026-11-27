import React from 'react';
import { Gift } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { SideDrawer } from './components/SideDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { SpinWheelModal } from './components/SpinWheelModal';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CouponsPage } from './pages/CouponsPage';
import { ContactPage, FaqsPage, PolicyPage } from './pages/InfoPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const StorefrontRouter: React.FC = () => {
  const { pathname, setSpinWheelOpen, toasts } = useStore();

  const renderPage = () => {
    if (pathname === '/' || pathname === '') return <HomePage />;
    if (pathname.startsWith('/product/')) {
      const id = decodeURIComponent(pathname.slice('/product/'.length));
      return <ProductDetailPage productId={id} />;
    }
    if (pathname.startsWith('/category/')) {
      const id = decodeURIComponent(pathname.slice('/category/'.length));
      return <CategoryPage categoryId={id} mode="category" />;
    }
    if (pathname === '/new-arrivals') return <CategoryPage mode="new-arrivals" />;
    if (pathname === '/wishlist') return <WishlistPage />;
    if (pathname === '/cart') return <CartPage />;
    if (pathname === '/checkout') return <CheckoutPage />;
    if (pathname === '/coupons') return <CouponsPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/faqs') return <FaqsPage />;
    if (pathname.startsWith('/policy/')) {
      const slug = decodeURIComponent(pathname.slice('/policy/'.length));
      return <PolicyPage slug={slug} />;
    }
    if (pathname === '/admin') return <AdminDashboardPage />;
    return <HomePage />;
  };

  const hideFloatingWheel = pathname.startsWith('/admin') || pathname === '/checkout';

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#49392C]">
      <Navbar />

      <div className="flex-1">{renderPage()}</div>

      <Footer />

      {/* Overlays & Drawers */}
      <SideDrawer />
      <SearchOverlay />
      <CartDrawer />
      <SpinWheelModal />

      {/* Part 16 – Non-intrusive Floating Champagne-Gold Spin & Win Entry Button */}
      {!hideFloatingWheel && (
        <button
          type="button"
          onClick={() => setSpinWheelOpen(true)}
          aria-label="Open Spin and Win Privilege Wheel"
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-30 h-12 px-4 rounded-full bg-gradient-to-r from-[#695441] to-[#49392C] text-[#F6EFE3] border border-[#C3A477] shadow-[0_8px_24px_rgba(73,57,44,0.28)] hover:scale-[1.03] transition-transform flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#C3A477]"
        >
          <Gift className="w-4 h-4 text-[#C3A477]" />
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap">Spin &amp; Win</span>
        </button>
      )}

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-[90vw] max-w-sm pointer-events-none"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium shadow-lg border text-center ${
                t.tone === 'error'
                  ? 'bg-[#F6EFE3] border-[#B0614E] text-[#7D3B2E]'
                  : 'bg-[#49392C] border-[#C3A477]/75 text-[#F6EFE3]'
              }`}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <StorefrontRouter />
      </StoreProvider>
    </ErrorBoundary>
  );
}
