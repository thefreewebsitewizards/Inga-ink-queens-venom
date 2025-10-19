import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-accent-dark dark:bg-black text-text-dark py-12 px-4 sm:px-6 lg:px-10 mt-12">
      <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined mb-4 text-primary text-2xl">local_florist</span>
            <h3 className="font-display font-bold text-xl mb-4">Queen's Venom</h3>
          </div>
          <p className="text-base text-text-dark/70">
            Crafting regal elegance for the modern sovereign.
          </p>
        </div>
        
        <div>
          <h3 className="font-display font-bold text-xl mb-4">Shop</h3>
          <ul className="space-y-3 text-base text-text-dark/70">
            <li>
              <Link to="/products" className="hover:text-primary transition-colors">
                Products
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-primary transition-colors">
                Collections
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-primary transition-colors">
                New Arrivals
              </Link>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-display font-bold text-xl mb-4">About Us</h3>
          <ul className="space-y-3 text-base text-text-dark/70">
            <li>
              <Link to="/about" className="hover:text-primary transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#contact">
                Contact
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#shipping">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#privacy">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-display font-bold text-xl mb-4">Follow Us</h3>
          <div className="flex space-x-5">
            <a className="text-text-dark/80 hover:text-primary transition-colors" href="#">
              <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path 
                  clipRule="evenodd" 
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" 
                  fillRule="evenodd"
                />
              </svg>
            </a>
            <a className="text-text-dark/80 hover:text-primary transition-colors" href="#">
              <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a className="text-text-dark/80 hover:text-primary transition-colors" href="#">
              <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path 
                  clipRule="evenodd" 
                  d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.002 1.635c-2.36 0-2.673.01-3.616.056a3.264 3.264 0 00-1.802.63C5.16 5.04 5.04 5.16 4.383 5.818a3.264 3.264 0 00-.63 1.802c-.046.943-.056 1.256-.056 3.616s.01 2.673.056 3.616c.05.946.216 1.543.63 1.802.658.658 1.256.778 1.802.63.943.046 1.256.056 3.616.056s2.673-.01 3.616-.056c.946-.05 1.543-.216 1.802-.63.658-.658.778-1.256.63-1.802.046-.943.056-1.256.056-3.616s-.01-2.673-.056-3.616c-.05-.946-.216-1.543-.63-1.802-.658-.658-1.256-.778-1.802-.63-.943-.046-1.256-.056-3.616-.056zM12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5zm0 1.625a2.125 2.125 0 110 4.25 2.125 2.125 0 010-4.25zM16.125 7.125a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25z" 
                  fillRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div className="mt-10 pt-8 border-t border-solid border-text-dark/20 text-center text-base text-text-dark/60">
        <p>© 2024 Queen's Venom. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;