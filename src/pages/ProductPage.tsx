import React from 'react';
import { Link } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  alt: string;
}

const ProductPage: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: "Emerald Cut Ring",
      price: "$2,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfsN3RRQp88FCK42XwrC4_4ikIZHlLfD-XvAEMDpks3_G1hKAChm8k05mroIDlMzJgPhh9Ez-EtNKiDI2iflwgEMFENQmp3OA1E-E9QJZQAibyNcI-fh2zAC3iutuv57Lg-gYy5yO698O2M-hR8lmcisyxg5MNFW2UHUvRdEZVp7nZUVWAD4eGbQWoad4y4lhnrAqKetrJCktUCC7qMuWfpicLyhkqW-H-diW-fkWBVAwDPmy560cX4FyvaiH5A8m6j6ZKbqbunvmY",
      alt: "Emerald Cut Solitaire Ring"
    },
    {
      id: 2,
      name: "Diamond Necklace",
      price: "$5,000",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMgnYbpajR1GePxhaUMYTlBTOdKaGLdJ6UWx-niVCiJ1NIQ-zqlsjvMelbBs0dXXfs02SM7e6Ih0x5FDWSyNxE0BEvffnCeCqqyyPkcjhx9olLxuU9kYleKIurPTToxK810XRjsgSo5EjgERK7pF7DCfL1iCcSeczKHat9xMnNH_CtFwX4KYRwKkOEK8FFmZXxlPH7FHtt0Pff7IPAnKy7nE68mMioegwG4ZIJaHlIDA_DOgaayiBnYsesa2K-BzXANz0_RXlydwkx",
      alt: "Diamond pendant necklace"
    },
    {
      id: 3,
      name: "Gold Earrings",
      price: "$1,200",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpm2yl-Xwv13SWR-ZV_oSQs2U-pJqqGZBpf75gRdDyIWM21uNvzHQYan9oJ1ADHdoCL4rFQ0ggG4aro8IIDaWiIdrW5249E3Z0SNd4kRPM5n6bIh3-710txUvqSLbB_Ix4ZR3wZsIjx9kySqiD3wu26JQZIUuYDA_RNIQxdbnV4946dPRBg0wAIcjM6E6tPgzY1_jfKki9X_-PRFIHfCZynW0fXXStv-lIenZqjU8_IzEEjldgxmIN2GEZy3s1wb6CgeECSx6P9MEb",
      alt: "Gold hoop earrings"
    },
    {
      id: 4,
      name: "Sapphire Bracelet",
      price: "$3,800",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-8txBVeo16RQF46dWGWR_UwZMcJL6H4i_dnVwmP2DrN_BLIrsqsMFhxl4mRCKVVCoCDuCbY7TrkdJTaMPGM_97BOHuT49IfG3BIRwJ8Faisk3acYCH0DClkMcjXQg65D1rpW8TM67rM1jxORWghhjt54r_5Tcze4fz0gyYTEMwhACqhMIKmLDnSyhUi8hP5iTrIRT8YKBHt3TCJGpIdwb5n069y_dddd_PePBrR8GtGkLnxVUVM0OfsGL-mpK90Mh14YGoy6ZBol-",
      alt: "A sapphire bracelet on a textured surface"
    },
    {
      id: 5,
      name: "Ruby Pendant",
      price: "$2,100",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2MIPVAw2Y5dhzOYPNhYl2_r14ucs5UHHFA3t4z0pQxCR3IHwJbS1e_veMhpYzzmbG8Boq2OkfzD43DUlVzoZ0dRaTHiEY3a5v60VoyRIIzFHTmnCcJTdHOqEuIYD4RPWJ2auaIBav6tWwdxKTx8pi0GSlF5gWRa__Dn4NcAa7MzdyfKKTmN17mJD0neHFYW-DvvMongy-XnxWakjThH3DyIvPfkT6fZzuCZWUwBSp4_l_0QFfUBnwlgU0bpChmLXh_tBc5R5o21Ix",
      alt: "A detailed ruby pendant"
    },
    {
      id: 6,
      name: "Pearl Necklace",
      price: "$4,500",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLUVEsqyJkM76upoL3VdMM-xs5UxpxrHCfUR8wG-k3KlbFeHpIoWjf-lzdr9FETOk3AeGMtXrI_BY5pyaKun3wxeSdwxed_wqbOm5aO3buhQBMkXIw1QMdza0X3oA4uTKwhBg8zh2Jaiwwy6a6LwbohEIkrwz7yAzT7-aWNTb_jzqvoY6pAjZcID36t05hNDgElTPUWXeYy8kkDioJlje-MNAz-KzzI_gO69SlQectgz3BdKfrn0NXIIRXZJAbZhq94feIVmy40_EO",
      alt: "A classic pearl necklace"
    }
  ];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex-1 px-4 lg:px-10 py-8">
          <div className="w-full mx-auto">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <p className="text-text-light dark:text-text-dark text-5xl font-bold leading-tight tracking-[-0.033em] min-w-72">Our Exquisite Collections</p>
            </div>
            <div className="flex flex-col md:flex-row gap-8">
              <aside className="w-full md:w-1/4">
                <div className="sticky top-28">
                  <div className="flex flex-col gap-6 p-6 bg-background-light dark:bg-background-dark border border-primary/20 dark:border-primary/30 shadow-sm">
                    <div className="flex flex-col">
                      <h3 className="text-text-light dark:text-text-dark text-lg font-bold leading-normal">Filters</h3>
                      <p className="text-text-light/70 dark:text-text-dark/70 text-sm font-normal leading-normal">Showing 12 of 86 items</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div>
                        <h4 className="text-text-light dark:text-text-dark text-base font-semibold leading-normal mb-2">Sort by</h4>
                        <select className="form-select w-full bg-primary/10 dark:bg-primary/20 border-none text-text-light dark:text-text-dark focus:ring-primary">
                          <option>Popularity</option>
                          <option>New Arrivals</option>
                          <option>Price: Low to High</option>
                          <option>Price: High to Low</option>
                        </select>
                      </div>
                      <div>
                        <h4 className="text-text-light dark:text-text-dark text-base font-semibold leading-normal mb-2">Category</h4>
                        <div className="flex flex-col gap-2">
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Rings
                          </label>
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Necklaces
                          </label>
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Earrings
                          </label>
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Bracelets
                          </label>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-text-light dark:text-text-dark text-base font-semibold leading-normal mb-2">Material</h4>
                        <div className="flex flex-col gap-2">
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Gold
                          </label>
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Silver
                          </label>
                          <label className="flex items-center gap-2 text-text-light dark:text-text-dark">
                            <input className="form-checkbox rounded text-primary focus:ring-primary" type="checkbox" />
                            Diamonds
                          </label>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-text-light dark:text-text-dark text-base font-semibold leading-normal mb-2">Price Range</h4>
                        <input className="w-full h-2 bg-primary/20 appearance-none cursor-pointer dark:bg-primary/30 [&::-webkit-slider-thumb]:bg-primary" type="range" />
                        <div className="flex justify-between text-sm text-text-light/70 dark:text-text-dark/70 mt-1">
                          <span>$500</span>
                          <span>$10,000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
              <div className="w-full md:w-3/4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <div key={product.id} className="group relative flex flex-col gap-3 pb-3 overflow-hidden border border-transparent hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300">
                      <div className="relative w-full aspect-[3/4] overflow-hidden">
                        <div className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-300 group-hover:scale-105" data-alt={product.alt} style={{backgroundImage: `url("${product.imageUrl}")`}}></div>
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Link 
                            to={`/product/${product.id}`}
                            className="bg-primary text-background-dark font-bold py-2 px-4 flex items-center gap-2 hover:bg-primary/90 transition-colors"
                          >
                            <span className="material-symbols-outlined text-base">visibility</span>
                            Quick View
                          </Link>
                        </div>
                      </div>
                      <div>
                        <p className="text-text-light dark:text-text-dark text-lg font-semibold leading-normal">{product.name}</p>
                        <p className="text-primary text-base font-medium leading-normal">{product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center p-4 mt-8">
                  <a className="flex size-10 items-center justify-center" href="#">
                    <span className="material-symbols-outlined text-text-light dark:text-text-dark">chevron_left</span>
                  </a>
                  <a className="text-sm font-bold leading-normal tracking-[0.015em] flex size-10 items-center justify-center text-background-dark dark:text-background-dark bg-primary" href="#">1</a>
                  <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-primary/20 dark:hover:bg-primary/30" href="#">2</a>
                  <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-primary/20 dark:hover:bg-primary/30" href="#">3</a>
                  <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark">...</span>
                  <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-primary/20 dark:hover:bg-primary/30" href="#">8</a>
                  <a className="flex size-10 items-center justify-center" href="#">
                    <span className="material-symbols-outlined text-text-light dark:text-text-dark">chevron_right</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductPage;