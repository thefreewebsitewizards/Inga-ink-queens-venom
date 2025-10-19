import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <div className="w-full">
      <div 
        className="flex min-h-[580px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 items-center justify-center p-4" 
        data-alt="Model wearing a signature Queen's Venom necklace, exuding regal confidence." 
        style={{
          backgroundImage: 'linear-gradient(rgba(26, 20, 13, 0.4) 0%, rgba(26, 20, 13, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD0o0W0j-RJcKhv9ZOduquPSGENSZ2fKStgZbATAXYE2_qCWFPtg21kTHafUBjAeq9HIKi82FY1IWZnNRggEk3y00oSNfWJZztvCdyZxt_4JfYsrshHHF0qCeFgVe4MsRr89g_XDh08S-UGGLg2lNe2Yo3LTptr_Dg8WLbUCOPozsxOQVNhWzEyvi2zu8D4qwZY8PkM-di1dSIL2FWMJjBtETTbNCQTp8-_CiOegJvzqhRGlaDR-Nc5Jnlz9NatQroTFk66QjXv8TLh")'
        }}
      >
        <div className="relative z-20 flex flex-col gap-4 text-center max-w-2xl">
          <h1 className="text-white text-5xl font-display font-bold leading-tight tracking-wide @[480px]:text-6xl">
            Where Majesty Meets Artistry
          </h1>
          <h2 className="text-white/90 text-lg font-body font-light leading-relaxed @[480px]:text-xl">
            Explore handcrafted jewels that embody the grace and power of a queen. Each piece, a testament to timeless elegance.
          </h2>
        </div>
        <Link 
          to="/products"
          className="relative z-20 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-12 px-6 @[480px]:h-14 @[480px]:px-8 bg-primary text-text-light text-base font-bold leading-normal tracking-wider @[480px]:text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
        >
          <span className="truncate">Discover the Collection</span>
        </Link>
      </div>
    </div>
  );
};

export default HeroSection;