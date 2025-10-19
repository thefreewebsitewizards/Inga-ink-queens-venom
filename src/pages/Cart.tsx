import React from 'react';
import { useCart } from '../contexts/CartContext';

const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 15.00;
  const taxes = subtotal * 0.08;
  const total = subtotal + shipping + taxes;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
\        <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full flex-1">
            <main className="flex-1 px-4 py-8 md:py-12">
              <div className="flex flex-wrap gap-2 p-4">
                <a className="text-[#9a804c] dark:text-primary/70 text-sm font-medium leading-normal" href="#">Home</a>
                <span className="text-[#9a804c] dark:text-primary/70 text-sm font-medium leading-normal">/</span>
                <span className="text-[#1b170d] dark:text-background-light text-sm font-medium leading-normal">Cart</span>
              </div>
              <div className="flex flex-wrap justify-between gap-3 p-4">
                <p className="text-[#1b170d] dark:text-background-light text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em] min-w-72">Your Royal Cart</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">
                <div className="lg:col-span-2 space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-[#f3efe7] dark:bg-background-dark/20 px-4 py-3 justify-between">
                      <div className="flex items-start gap-4">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover size-24" data-alt={item.name} style={{backgroundImage: `url("${item.image}")`}}></div>
                        <div className="flex flex-1 flex-col justify-center">
                          <p className="text-[#1b170d] dark:text-background-light text-lg font-medium leading-normal">{item.name}</p>
                          <p className="text-[#9a804c] dark:text-primary/70 text-base font-normal leading-normal">${item.price.toFixed(2)}</p>
                          <p className="text-[#9a804c] dark:text-primary/70 text-sm font-normal leading-normal mt-1">{item.description}</p>
                        </div>
                      </div>
                      <div className="shrink-0 flex flex-col justify-between items-end">
                        <div className="flex items-center gap-2 text-[#1b170d] dark:text-background-light">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-base font-medium leading-normal flex h-8 w-8 items-center justify-center bg-background-light dark:bg-background-dark cursor-pointer"
                          >
                            -
                          </button>
                          <input 
                            className="text-base font-medium leading-normal w-8 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" 
                            type="number" 
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          />
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-base font-medium leading-normal flex h-8 w-8 items-center justify-center bg-background-light dark:bg-background-dark cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-[#9a804c] dark:text-primary/70 hover:text-red-500 dark:hover:text-red-400"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-1">
                  <div className="bg-[#f3efe7] dark:bg-background-dark/20 p-6 lg:p-8 sticky top-28">
                    <h3 className="text-2xl font-bold text-[#1b170d] dark:text-background-light mb-6">Order Summary</h3>
                    <div className="space-y-4 text-[#1b170d] dark:text-background-light">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>${shipping.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taxes</span>
                        <span>${taxes.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-dashed border-[#9a804c] dark:border-primary/50 my-4"></div>
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                    <button className="w-full mt-8 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-12 px-6 bg-primary text-[#1b170d] text-lg font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">Proceed to Checkout</span>
                    </button>
                    <div className="flex items-center justify-center gap-2 mt-4 text-xs text-[#9a804c] dark:text-primary/70">
                      <span className="material-symbols-outlined text-base">lock</span>
                      <span>Secure Checkout</span>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;