import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { InquiryProvider } from './context/InquiryContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { BottomActionBar, InquiryModal } from './components/layout/InquiryComponents';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './components/Home';
import AboutUsPage from './pages/AboutUsPage';
import ServicePage from './pages/ServicePage';
import ServicesLandingPage from './pages/ServicesLandingPage';
import FranchisePage from './pages/FranchisePage';
import ShopPage from './pages/ShopPage';
import ContactPage from './pages/ContactPage';
import OffersPage from './pages/OffersPage';
import BookingPage from './pages/BookingPage';
import SalonFinder from './pages/SalonFinder';
import AuthPage from './pages/AuthPage';
import AccountPage from './pages/AccountPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import PaymentPage from './pages/PaymentPage';
import OrdersPage from './pages/OrdersPage';

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <CartProvider>
        <WishlistProvider>
          <InquiryProvider>
          <div className="app-container">
            <Header />
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/services" element={<ServicesLandingPage />} />
              <Route path="/services/:type" element={<ServicePage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/salon-finder" element={<SalonFinder />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              {/* Legacy Aliases */}
              <Route path="/ladies" element={<ServicePage />} />
              <Route path="/gents" element={<ServicePage />} />
              <Route path="/bridal" element={<ServicePage />} />
              <Route path="/pmu" element={<ServicePage />} />
              <Route path="/franchise" element={<FranchisePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/offers" element={<OffersPage />} />
              {/* Fallback */}
              <Route path="*" element={<Home />} />
            </Routes>
          <Footer />
          <BottomActionBar />
          <InquiryModal />
        </div>
        </InquiryProvider>
       </WishlistProvider>
      </CartProvider>
    </Router>
  );
};

export default App;
