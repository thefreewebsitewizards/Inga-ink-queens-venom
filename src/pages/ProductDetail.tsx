import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  alt: string;
  description: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "The Serpent's Embrace Emerald Necklace",
    price: "$2,500",
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "The Serpent's Embrace Emerald Necklace",
    description: "Crafted from 18k gold, this exquisite necklace features a mesmerizing pear-cut emerald, cradled in a delicate serpent design. The serpent, a symbol of eternal love and wisdom, is intricately detailed with sparkling diamond eyes. A true statement piece, the Serpent's Embrace necklace is a testament to the masterful craftsmanship of Queen's Venom.",
    category: "Necklaces"
  },
  {
    id: 2,
    name: "The Crimson Kiss Ring",
    price: "$1,800",
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "The Crimson Kiss Ring",
    description: "A stunning ruby ring that captures the essence of passion and power. Set in 18k white gold with intricate detailing.",
    category: "Rings"
  },
  {
    id: 3,
    name: "Ocean's Tear Earrings",
    price: "$1,500",
    imageUrl: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "Ocean's Tear Earrings",
    description: "Elegant sapphire earrings that shimmer like tears of the ocean. Crafted with precision and adorned with diamonds.",
    category: "Earrings"
  },
  {
    id: 4,
    name: "Starlight Diamond Bracelet",
    price: "$3,200",
    imageUrl: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "Starlight Diamond Bracelet",
    description: "A dazzling diamond bracelet that captures the brilliance of starlight. Each diamond is carefully selected for maximum sparkle.",
    category: "Bracelets"
  },
  {
    id: 5,
    name: "Sunburst Medallion",
    price: "$950",
    imageUrl: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "Sunburst Medallion",
    description: "A radiant gold medallion inspired by the sun's rays. Perfect for those who want to make a bold statement.",
    category: "Pendants"
  },
  {
    id: 6,
    name: "Midnight Obsidian Choker",
    price: "$1,200",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    alt: "Midnight Obsidian Choker",
    description: "A mysterious and elegant obsidian choker that embodies the darkness of midnight. Crafted for the bold and fearless.",
    category: "Chokers"
  }
];

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id || '1'));
  
  if (!product) {
    return (
      <main className="w-full">
        <div className="px-4 sm:px-10 lg:px-40 py-20 text-center">
          <h1 className="text-4xl font-bold text-[#1b170d] dark:text-background-light">Product Not Found</h1>
          <p className="text-[#9a804c] dark:text-primary/80 mt-4">The product you're looking for doesn't exist.</p>
          <Link to="/products" className="inline-block mt-6 px-6 py-3 bg-primary text-[#1b170d] font-bold hover:bg-primary/90 transition-colors">
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    const price = parseFloat(product.price.replace('$', '').replace(',', ''));
    addToCart({
      id: product.id,
      name: product.name,
      price: price,
      image: product.imageUrl,
      description: product.description,
    });
  };
  return (
    <main className="w-full">
      <div className="px-4 sm:px-10 lg:px-40 py-5">
        <div className="w-full mx-auto">
          <div className="flex flex-wrap gap-2 p-4">
            <Link to="/" className="text-[#9a804c] dark:text-primary/80 text-base font-medium leading-normal hover:text-primary">Home</Link>
            <span className="text-[#9a804c] dark:text-primary/80 text-base font-medium leading-normal">/</span>
            <Link to="/products" className="text-[#9a804c] dark:text-primary/80 text-base font-medium leading-normal hover:text-primary">{product.category}</Link>
            <span className="text-[#9a804c] dark:text-primary/80 text-base font-medium leading-normal">/</span>
            <span className="text-[#1b170d] dark:text-background-light text-base font-medium leading-normal">{product.name}</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
            <div className="flex flex-col gap-4">
              <div className="group relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt={product.alt} style={{backgroundImage: `url("${product.imageUrl}")`}}></div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="w-full aspect-square bg-center bg-no-repeat bg-cover" data-alt="Close up of the emerald" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}}></div>
                <div className="w-full aspect-square bg-center bg-no-repeat bg-cover" data-alt="Side view of the necklace" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}}></div>
                <div className="w-full aspect-square bg-center bg-no-repeat bg-cover" data-alt="Necklace worn by a model" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}}></div>
                <div className="w-full aspect-square bg-center bg-no-repeat bg-cover" data-alt="Packaging for the necklace" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}}></div>
              </div>
            </div>
            <div className="flex flex-col p-4">
              <p className="text-[#1b170d] dark:text-background-light text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em] font-display">{product.name}</p>
              <p className="text-[#9a804c] dark:text-primary/80 text-2xl font-normal leading-normal mt-4">{product.price}</p>
              <p className="text-[#1b170d] dark:text-gray-300 text-base font-normal leading-relaxed mt-6">
                {product.description}
              </p>
              <button 
                onClick={handleAddToCart}
                className="w-full mt-8 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden h-12 px-6 bg-primary text-[#1b170d] text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors duration-300"
              >
                <span className="truncate">Add to Cart</span>
              </button>
              <div className="mt-8 border-t border-[#f3efe7] dark:border-background-dark/50 pt-6">
                <h3 className="text-lg font-bold text-[#1b170d] dark:text-background-light">Customer Reviews</h3>
                <div className="flex items-center mt-2">
                  <div className="flex text-primary">
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star_half</span>
                  </div>
                  <span className="ml-2 text-sm text-[#9a804c] dark:text-primary/80">(12 Reviews)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center text-[#1b170d] dark:text-background-light font-display">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              {products.filter(p => p.id !== product.id).slice(0, 4).map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`} className="flex flex-col gap-4 group">
                  <div className="overflow-hidden">
                    <div className="w-full bg-center bg-no-repeat bg-cover aspect-square transition-transform duration-300 group-hover:scale-110" data-alt={relatedProduct.alt} style={{backgroundImage: `url("${relatedProduct.imageUrl}")`}}></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1b170d] dark:text-background-light">{relatedProduct.name}</h3>
                    <p className="text-[#9a804c] dark:text-primary/80">{relatedProduct.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;