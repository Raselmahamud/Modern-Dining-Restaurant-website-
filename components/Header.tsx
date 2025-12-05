import React, { useState } from 'react';
import { Menu, ShoppingBag, X, Phone, Calendar, User as UserIcon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onOpenBooking }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
  ];

  const handleProfileClick = () => {
    if (user) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed w-full top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
                <span className="text-3xl font-serif font-bold text-primary tracking-tighter">Swaad</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 mt-2">Dining</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
            >
              <Calendar size={18} />
              <span className="hidden lg:inline">Book Table</span>
            </button>
            <button
              onClick={onOpenCart}
              className="relative p-2 text-gray-700 hover:text-primary transition-colors"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* User Profile Button */}
            {user ? (
              <button 
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 pl-2"
              >
                <img 
                  src={user.avatar} 
                  alt="User" 
                  className="w-8 h-8 rounded-full border border-gray-200 object-cover" 
                />
              </button>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-bold hover:bg-primary transition-colors"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button
              onClick={onOpenCart}
              className="relative p-2 text-gray-700"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-primary p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 h-screen overflow-y-auto">
          <div className="px-4 pt-4 pb-20 space-y-2">
            
            {/* Mobile User Profile Section */}
            <div 
              onClick={handleProfileClick}
              className="flex items-center gap-4 p-4 mb-6 bg-gray-50 rounded-xl cursor-pointer"
            >
              {user ? (
                <>
                  <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">View Profile</p>
                  </div>
                </>
              ) : (
                <>
                   <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                     <UserIcon size={24} />
                   </div>
                   <div>
                    <p className="font-bold text-gray-900">Guest User</p>
                    <p className="text-xs text-primary font-bold">Login / Sign Up</p>
                  </div>
                </>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 rounded-lg text-lg font-medium text-gray-700 hover:text-primary hover:bg-orange-50"
              >
                {link.name}
              </Link>
            ))}
             <button
              onClick={() => {
                onOpenBooking();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-3 rounded-lg text-lg font-medium text-gray-700 hover:text-primary hover:bg-orange-50 flex items-center gap-2"
            >
              <Calendar size={20} />
              Book Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;