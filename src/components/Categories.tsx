import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryItem {
  title: string;
  imageUrl: string;
  alt: string;
}

const Categories: React.FC = () => {
  const categories: CategoryItem[] = [
    {
      title: "Pearl",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp_jYpmq577XIJk-Inw5IiDpBQ4Fyu3XyK9u3UP5ZohiDTMxwSHZPM1plT78PFx_eCpa4a838S9sEyxqfgxBb8U6Jo2hegFFUKcSXcK7Cb6HmczeUVY2VWSu9vl1qwLEwRQFaMAHBV5JXVcTt9OeWLhgSp0nhw9R6S6Cm7c_wAzmBRk3U3gGZUrqvOBWqeRMQjfXYN8ASsGKATdVHXpYrycmCb06txhIa-cgPrGtAk4j1yS_IWiIOxRicTgGunnxim9kyNrrpPxY97",
      alt: "A lustrous pearl necklace"
    },
    {
      title: "Gems",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCco8F5Xm2CVJ70b0Vo76YIIG0DtGJPjsr3_t7COMFi0Jw7QN4B3ZJM-55zqIUpfifb0YPLKb_Bj1uiFy0IqKV8YzN6pNyNM03qxAq315dYBb2uP7tZn6Y_xyHLJmCGLfQp6QJf4cvNraABgCnh8If6mhw_VgYZNmJlfXQQgglsHdmWMJHsgZxWq6KsnM_LC73HCzEPYrrOsjqndyDAhNWbqGkeW7GqADQpTb2M1iIRxj-EP5Wgv5kVKH08aAKeDDLaREwCwZvoLN6P",
      alt: "A collection of sparkling gemstones"
    },
    {
      title: "Enchanted",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi2yJUmtyYmqunNmS2eADcZRR8hJJ06ZDAbrfah4aMGJF5Q5mcxHOs9WP_mnuBIjKGrQuDKeSz5q05GcRAsVuQK1WQkmV-844JvPITrIs1FQsTpMQVkou04M9gcbW98GVFY_woKOhiO_UIHn04EZ4WRicbry_comVZ5RTIYAOL5ND0JuuwyxLYMKgzeEvdplwz0BebL3q5EE3Z793mKObAKnDvKkxnlQv-AHwYXsZdm4-dN6ARjJ2xGMA4CRkRv6ahy_VBBu8eo63P",
      alt: "A magical and intricate jewelry piece"
    }
  ];

  return (
    <section>
      <h2 className="text-text-light dark:text-text-dark text-3xl font-display font-bold leading-tight tracking-wider px-4 pb-4 pt-16 text-center">
        Royal Categories
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 p-4">
        {categories.map((category, index) => (
          <Link 
            key={index}
            to="/products"
            className="group relative bg-cover bg-center flex flex-col gap-3 items-center justify-center aspect-square overflow-hidden cursor-pointer" 
            data-alt={category.alt}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300"></div>
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" 
              style={{ backgroundImage: `url("${category.imageUrl}")` }}
            ></div>
            <p className="relative z-10 text-white text-xl font-display font-bold tracking-wider w-[70%] text-center">
              {category.title}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;