import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import AiWaiter from './components/AiWaiter';
import ServicesSection from './components/ServicesSection';
import ProductModal from './components/ProductModal';
import CheckoutPage from './components/CheckoutPage';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import AboutPage from './components/AboutPage';
import BlogPage from './components/BlogPage';
import HomeBookingSection from './components/HomeBookingSection';
import GallerySection from './components/GallerySection';
import HomeBlogSection from './components/HomeBlogSection';
import AdminPage from './components/AdminPage';
import { AuthProvider } from './contexts/AuthContext';
import { CartItem, MenuItem } from './types';

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, cartCount, onOpenCart, onOpenBooking }) => (
  <>
    <Header
      cartCount={cartCount}
      onOpenCart={onOpenCart}
      onOpenBooking={onOpenBooking}
    />
    <main className="flex-grow pt-20">
      {children}
    </main>
    <Footer />
  </>
);

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  // Product Modal State
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  const openProductModal = (item: MenuItem) => {
    setSelectedItem(item);
    setIsProductModalOpen(true);
  };

  const addToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      // Check if exact same configuration exists (using cartId)
      const existing = prev.find((i) => i.cartId === newItem.cartId);
      if (existing) {
        return prev.map((i) =>
          i.cartId === newItem.cartId ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartId === cartId) {
          return { ...item, quantity: Math.max(0, item.quantity + delta) };
        }
        return item;
      }).filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handlePlaceOrder = () => {
    // Logic to clear cart after successful payment in CheckoutPage
    setCartItems([]);
    setIsCartOpen(false);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const handleOpenCart = () => setIsCartOpen(true);
  const handleOpenBooking = () => setIsBookingOpen(true);

  // Page Components
  const Home = () => (
    <>
      <Header
        cartCount={cartCount}
        onOpenCart={handleOpenCart}
        onOpenBooking={handleOpenBooking}
      />
      <Hero />
      <ServicesSection />
      <MenuSection onItemClick={openProductModal} />
      <HomeBookingSection />
      <GallerySection />
      <HomeBlogSection />
      <Footer />
    </>
  );

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50 selection:bg-primary selection:text-white">
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/menu" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <MenuSection onItemClick={openProductModal} />
              </Layout>
            } />
            
            <Route path="/services" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <ServicesSection />
                 <div className="bg-primary py-16 text-center text-white">
                    <h2 className="text-3xl font-serif font-bold mb-4">Ready to Dine?</h2>
                    <button onClick={() => setIsBookingOpen(true)} className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">Book A Table Now</button>
                 </div>
              </Layout>
            } />

            <Route path="/about" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <AboutPage />
              </Layout>
            } />

            <Route path="/blog" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <BlogPage />
              </Layout>
            } />

            <Route path="/login" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <LoginPage />
              </Layout>
            } />

            <Route path="/profile" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                <ProfilePage />
              </Layout>
            } />

            <Route path="/checkout" element={
              <Layout cartCount={cartCount} onOpenCart={handleOpenCart} onOpenBooking={handleOpenBooking}>
                 <CheckoutPage cartItems={cartItems} onPlaceOrder={handlePlaceOrder} />
              </Layout>
            } />

            {/* Admin Route - No Layout/Header/Footer for full immersion */}
            <Route path="/admin" element={<AdminPage />} />

          </Routes>

          {/* Modals & Drawers */}
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
          />

          <ProductModal
            item={selectedItem}
            isOpen={isProductModalOpen}
            onClose={() => setIsProductModalOpen(false)}
            onAddToCart={addToCart}
          />

          <BookingForm
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />

          {/* AI Chatbot */}
          <AiWaiter />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;