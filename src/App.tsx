/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import { CartItem, CategoryFilter, Product, RouteName, Size } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CookieDialog } from './components/CookieDialog';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PoliciesPage } from './pages/PoliciesPage';

function parseHash(): { route: RouteName; slug: string | null } {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return { route: 'home', slug: null };
  if (raw === 'shop') return { route: 'shop', slug: null };
  if (raw === 'about') return { route: 'about', slug: null };
  if (raw === 'contact') return { route: 'contact', slug: null };
  if (raw === 'policies') return { route: 'policies', slug: null };
  if (raw.startsWith('product/')) {
    const slug = raw.slice('product/'.length);
    if (PRODUCTS.some((p) => p.slug === slug)) {
      return { route: 'product', slug };
    }
  }
  return { route: 'home', slug: null };
}

export default function App() {
  const initial = parseHash();
  const [route, setRoute] = useState<RouteName>(initial.route);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initial.slug);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [optionalCookies, setOptionalCookies] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash();
      setRoute(next.route);
      setSelectedSlug(next.slug);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: RouteName, slug?: string) => {
    const targetHash =
      nextRoute === 'product' && slug ? `#product/${slug}` : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      setSelectedSlug(slug ?? null);
      window.scrollTo({ top: 0 });
    }
    setMobileMenuOpen(false);
  };

  const handleSelectProduct = (slug: string) => {
    navigate('product', slug);
  };

  const handleAddToCart = (product: Product, size: Size) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, size: Size, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: Size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeProduct =
    (selectedSlug && PRODUCTS.find((p) => p.slug === selectedSlug)) || PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF7] text-[#24171A]">
      <Header
        currentRoute={route}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={(r) => navigate(r)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <main id="app" tabIndex={-1} className="flex-1 focus:outline-none">
        {route === 'home' && (
          <HomePage
            onNavigate={(r) => navigate(r)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'shop' && (
          <ShopPage
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onClearSearch={() => setSearchQuery('')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
            onBackToShop={() => navigate('shop')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'about' && <AboutPage onNavigate={(r) => navigate(r)} />}

        {route === 'contact' && <ContactPage />}

        {route === 'policies' && (
          <PoliciesPage
            optionalCookies={optionalCookies}
            onOpenCookies={() => setCookieModalOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={(r) => navigate(r)}
        onOpenCookies={() => setCookieModalOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onBrowseShop={() => navigate('shop')}
      />

      <CookieDialog
        isOpen={cookieModalOpen}
        optionalCookies={optionalCookies}
        onAccept={() => {
          setOptionalCookies(true);
          setCookieModalOpen(false);
        }}
        onReject={() => {
          setOptionalCookies(false);
          setCookieModalOpen(false);
        }}
        onClose={() => setCookieModalOpen(false)}
      />
    </div>
  );
}
