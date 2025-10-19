import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md flex items-center justify-between whitespace-nowrap border-b border-solid border-b-primary/20 dark:border-b-primary/30 px-4 sm:px-6 lg:px-10 py-4 shadow-lg">
      <div className="flex items-center gap-12">
        <Link to="/" className="flex items-center gap-3 text-text-light dark:text-text-dark">
          <div className="size-5 mb-2">
            <span className="material-symbols-outlined text-primary text-2xl">local_florist</span>
          </div>
          <h2 className="text-text-light dark:text-text-dark text-2xl font-display font-bold tracking-wider">
            Queen's Venom
          </h2>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          <Link 
            to="/" 
            className={`text-base font-medium hover:text-primary dark:hover:text-primary transition-colors ${
              isActive('/') ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/products" 
            className={`text-base font-medium hover:text-primary dark:hover:text-primary transition-colors ${
              isActive('/products') ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`}
          >
            Products
          </Link>
          <Link 
            to="/about" 
            className={`text-base font-medium hover:text-primary dark:hover:text-primary transition-colors ${
              isActive('/about') ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`}
          >
            About
          </Link>
          <Link 
            to="/account" 
            className={`text-base font-medium hover:text-primary dark:hover:text-primary transition-colors ${
              isActive('/account') ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`}
          >
            Account
          </Link>
        </nav>
      </div>
      <div className="flex flex-1 justify-end gap-2 sm:gap-4 md:gap-6">
        <div className="flex gap-2">
          <Link 
            to="/cart"
            className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 hover:from-primary/20 hover:to-primary/30 border border-primary/20 hover:border-primary/40 transition-all duration-300 group"
          >
            <svg 
              className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6M9 19h.01M20 19h.01" 
              />
            </svg>
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 hover:from-primary/20 hover:to-primary/30 border border-primary/20 hover:border-primary/40 transition-all duration-300 group"
        >
          {isMobileMenuOpen ? (
            <svg 
              className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg 
              className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <Link 
          to="/account"
          className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 hover:from-primary/20 hover:to-primary/30 border border-primary/20 hover:border-primary/40 transition-all duration-300 group"
        >
          <svg 
            className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
            />
          </svg>
        </Link>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          ref={mobileMenuRef}
          className="md:hidden absolute top-full left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-primary/20 dark:border-primary/30 shadow-xl z-50"
        >
          <nav className="flex flex-col p-6 space-y-6 items-center">
            
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium hover:text-primary transition-colors py-3 text-center ${
                isActive('/') ? 'text-primary' : 'text-text-light dark:text-text-dark'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium hover:text-primary transition-colors py-3 text-center ${
                isActive('/products') ? 'text-primary' : 'text-text-light dark:text-text-dark'
              }`}
            >
              Products
            </Link>
            <Link 
              to="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium hover:text-primary transition-colors py-3 text-center ${
                isActive('/about') ? 'text-primary' : 'text-text-light dark:text-text-dark'
              }`}
            >
              About
            </Link>
            <Link 
              to="/account" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium hover:text-primary transition-colors py-3 text-center ${
                isActive('/account') ? 'text-primary' : 'text-text-light dark:text-text-dark'
              }`}
            >
              Account
            </Link>
            <Link 
              to="/cart" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium hover:text-primary transition-colors py-3 text-center ${
                isActive('/cart') ? 'text-primary' : 'text-text-light dark:text-text-dark'
              }`}
            >
              Cart
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;