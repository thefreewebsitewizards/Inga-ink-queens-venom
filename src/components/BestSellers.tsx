import React from 'react';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  alt: string;
}

const BestSellers: React.FC = () => {
  const { addToCart } = useCart();
  
  const products: Product[] = [
    {
      id: 3,
      name: "Serpent's Kiss Necklace",
      price: "$2,450.00",
      imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=600&fit=crop&crop=center",
      alt: "Serpent's Kiss Necklace"
    },
    {
      id: 4,
      name: "Midnight Bloom Earrings",
      price: "$1,800.00",
      imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=600&fit=crop&crop=center",
      alt: "Midnight Bloom Earrings"
    },
    {
      id: 5,
      name: "Royal Amethyst Ring",
      price: "$3,200.00",
      imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=600&fit=crop&crop=center",
      alt: "Royal Amethyst Ring"
    }
  ];

  const handleAddToCart = (product: Product) => {
    const priceNumber = parseFloat(product.price.replace('$', '').replace(',', ''));
    addToCart({
      id: product.id,
      name: product.name,
      price: priceNumber,
      description: `Exquisite ${product.name.toLowerCase()} from our Queen's Favorites collection.`,
      image: product.imageUrl
    });
  };

  return (
    <section>
      <h2 className="text-text-light dark:text-text-dark text-3xl font-display font-bold leading-tight tracking-wider px-4 pb-4 pt-16 text-center">
        Queen's Favorites
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {products.map((product, index) => (
          <div 
            key={index}
            className="flex flex-col gap-4 overflow-hidden bg-background-light dark:bg-accent-dark border border-solid border-accent-light dark:border-accent-dark shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <img 
              alt={product.alt} 
              className="w-full h-72 object-cover" 
              src={product.imageUrl}
            />
            <div className="p-5 flex flex-col gap-3 flex-grow">
              <h3 className="text-xl font-display font-bold text-text-light dark:text-text-dark">
                {product.name}
              </h3>
              <p className="text-lg font-body text-primary">{product.price}</p>
              <button 
                onClick={() => handleAddToCart(product)}
                className="mt-auto w-full flex items-center justify-center h-11 px-4 bg-primary text-text-light text-base font-bold hover:bg-primary/90 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Brand Story Section */}
      <div className="my-20 px-4">
        <div className="bg-accent-light dark:bg-accent-dark p-8 lg:p-12 flex flex-col md:flex-row items-center gap-8 lg:gap-12">
          <div className="md:w-1/2 flex justify-center">
            <img 
              alt="Brand owner portrait" 
              className="w-64 h-64 lg:w-80 lg:h-80 object-cover shadow-lg border-4 border-white/50 dark:border-background-dark/50" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0o0W0j-RJcKhv9ZOduquPSGENSZ2fKStgZbATAXYE2_qCWFPtg21kTHafUBjAeq9HIKi82FY1IWZnNRggEk3y00oSNfWJZztvCdyZxt_4JfYsrshHHF0qCeFgVe4MsRr89g_XDh08S-UGGLg2lNe2Yo3LTptr_Dg8WLbUCOPozsxOQVNhWzEyvi2zu8D4qwZY8PkM-di1dSIL2FWMJjBtETTbNCQTp8-_CiOegJvzqhRGlaDR-Nc5Jnlz9NatQroTFk66QjXv8TLh"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-text-light dark:text-text-dark text-primary/80 dark:text-primary/90 tracking-wider">
              A Royal Legacy
            </h2>
            <p className="mt-4 text-lg font-body text-text-light/80 dark:text-text-dark/80 leading-relaxed">
              "Inspired by the strength and elegance of history's great queens, Queen's Venom was born from a desire to create jewelry that is not just worn, but experienced. Each gem is hand-selected, each design meticulously crafted, to empower the modern monarch within you. This is more than jewelry; it's a piece of a story, your story."
            </p>
            <p className="mt-4 text-base font-body font-semibold text-text-light dark:text-text-dark">
              - Isabella Sterling, Founder
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;