import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import AdminPage from './pages/AdminPage';

function LayoutShell() {
  const location = useLocation();
  const { products, categories } = useStore();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  // ★ Automatically apply rich Sindur Crimson theme for SubhoKusum pages & products!
  const isSubhoCategory = location.pathname.startsWith('/category/subhokusum');
  const productMatch = location.pathname.match(/^\/product\/(.+)$/);
  const matchedProduct = productMatch
    ? products.find((p) => p.id === productMatch[1])
    : null;
  const matchedCat = matchedProduct
    ? categories.find((c) => c.id === matchedProduct.categoryId)
    : null;
  const isSindur =
    isSubhoCategory ||
    matchedCat?.slug === 'subhokusum' ||
    matchedCat?.theme === 'sindur';

  return (
    <div
      className={`flex min-h-screen flex-col ${
        isSindur ? 'theme-sindur bg-[#59050E]' : 'theme-default bg-[#FAF6F0]'
      }`}
    >
      <Header isSindur={isSindur} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
      <Footer isSindur={isSindur} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <LayoutShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
