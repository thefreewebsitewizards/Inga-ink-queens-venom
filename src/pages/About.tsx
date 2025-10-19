import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="w-full">
          {/* Hero Section - Full Width */}
          <div className="w-full">
            <div className="flex min-h-[70vh] flex-col gap-8 bg-cover bg-center bg-no-repeat items-center justify-center p-4 relative" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'}}>
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70"></div>
              <div className="relative z-10 flex flex-col gap-6 text-center max-w-4xl mx-auto">
                <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                  A Legacy Forged in <span className="text-primary">Elegance</span>
                </h1>
                <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                  Discover the story behind our exquisite jewelry, where timeless elegance meets modern regality and every piece tells a tale of power and grace.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                  <Link 
                    to="/products" 
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary text-black text-lg font-bold tracking-wide hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    Explore the Collection
                  </Link>
                  <button 
                    onClick={() => {
                      const ourStorySection = document.getElementById('our-story');
                      ourStorySection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white text-lg font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-300"
                  >
                    Our Story
                  </button>
                </div>
              </div>
            </div>
          </div>
              
          {/* Our Story Section */}
          <section id="our-story" className="py-20 px-4 md:px-8 lg:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <div className="relative">
                    <div className="w-full h-[500px] bg-center bg-no-repeat bg-cover shadow-2xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80")'}}></div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 backdrop-blur-sm"></div>
                  </div>
                </div>
                <div className="order-1 lg:order-2 flex flex-col gap-8">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-primary mb-4">Our Story</h2>
                    <div className="w-24 h-1 bg-primary mb-8"></div>
                  </div>
                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed text-text-light dark:text-text-dark">
                      Queen's Venom was born from a legend whispered through generations—a tale of a mythical queen whose adornments were as captivating as her rule.
                    </p>
                    <p className="text-lg leading-relaxed text-text-light dark:text-text-dark">
                      Inspired by her strength and sophistication, we craft jewelry that is not merely an accessory, but an emblem of power and grace. Our collections are a tribute to the modern queen—the woman who is bold, confident, and unapologetically herself.
                    </p>
                    <p className="text-lg leading-relaxed text-text-light dark:text-text-dark">
                      Each piece tells a story, a narrative of heritage and ambition, designed to be cherished for a lifetime.
                    </p>
                  </div>
                  <div className="pt-4">
                    <Link 
                      to="/products" 
                      className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-primary/80 transition-colors group"
                    >
                      Discover Our Collections 
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Founder Section */}
          <section className="bg-gradient-to-r from-primary/5 to-primary/10 py-20 px-4 md:px-8 lg:px-16">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="flex justify-center lg:justify-start">
                  <div className="relative">
                    <div className="w-80 h-80 bg-center bg-no-repeat bg-cover shadow-2xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80")'}}></div>
                    <div className="absolute -top-4 -left-4 w-20 h-20 border-4 border-primary"></div>
                    <div className="absolute -bottom-4 -right-4 w-20 h-20 border-4 border-primary"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-8 text-center lg:text-left">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-primary mb-4">The Queen's Vision</h2>
                    <div className="w-24 h-1 bg-primary mb-8 mx-auto lg:mx-0"></div>
                  </div>
                  <blockquote className="text-xl md:text-2xl italic leading-relaxed text-text-light dark:text-text-dark font-light">
                    "Jewelry is more than just an accessory; it's a form of self-expression. My vision for Queen's Venom is to create pieces that empower women to embrace their inner queen and conquer the world with confidence and grace."
                  </blockquote>
                  <div className="flex flex-col gap-2">
                    <p className="text-lg font-semibold text-primary">Isabella Monarch</p>
                    <p className="text-base text-text-light/70 dark:text-text-dark/70">Founder & Creative Director, Queen's Venom</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
              <div className="flex flex-col gap-10 px-4 py-16 @container">
                <div className="flex flex-col gap-4 text-center">
                  <h1 className="tracking-light text-3xl font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px] mx-auto">
                    Our Craftsmanship
                  </h1>
                  <p className="text-base font-normal leading-relaxed max-w-[720px] mx-auto">
                    Each piece of Queen's Venom jewelry is a testament to our commitment to quality and artistry. We use only the finest materials and traditional techniques to create jewelry that is not just beautiful, but also tells a story.
                  </p>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
                  <div className="flex flex-col gap-3 pb-3">
                    <div className="w-full bg-center bg-no-repeat aspect-video bg-cover" data-alt="Close-up of a sparkling emerald gemstone." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAqArqVX92FMeLTOn2om1g8rBdkja-KeYVQWZNr-N278fR0Mb_IJTdDIPAkHLVWr7oaIcNSQgdL3fhcNamwXtHKA0YKs5NtAlz5ZvT_HuSFMQ8dGmyKkF7GJq3rGpkhChjs7WUX-E9co3L7D966q82bE118xYMgXX-bWsqG6hQBGs-I0FMqUdk6Mk_0tZ9C4Kardt4yRLHbmzI5oI5gR100m2HZMAyJ18RNTL-_ndgP0kOak_aO7nzGnIIX-4u8hpuG8SmxjfjvNGEH")'}}></div>
                    <div>
                      <p className="text-lg font-medium leading-normal text-primary">Ethically Sourced Gems</p>
                      <p className="text-sm font-normal leading-relaxed">
                        Our gems are sourced from mines that adhere to the strictest ethical and environmental standards.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 pb-3">
                    <div className="w-full bg-center bg-no-repeat aspect-video bg-cover" data-alt="A jeweler meticulously crafting a gold ring." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBO6bMzwwakE_WOmuqBmFx8xlUgW5dCuvl48ySyhAAy0PuAJfoapIB2ajS6bUC5A3n3CEik09U7ne3W5ymlnqKGcxfVq-VjXWY8XX2K0FPo0yJq_P4WoHkOxXRy73PF6B5B-mBWF0x4ePHd1SQz9b_bCm7w7M2bIT5K25WLPpASpUMdm5qESe-2dSiAhrWupI0ErgePx_KqETz2hmteaIsCtnIQjgSv8dCmcZurlNCPewvIT26wLrQG7W8yQCHbpgB0UJyRlRpdMl_5")'}}></div>
                    <div>
                      <p className="text-lg font-medium leading-normal text-primary">Handcrafted Perfection</p>
                      <p className="text-sm font-normal leading-relaxed">Every piece is meticulously handcrafted by our master jewelers, ensuring a flawless finish.</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 pb-3">
                    <div className="w-full bg-center bg-no-repeat aspect-video bg-cover" data-alt="A collection of elegant gold necklaces with intricate designs." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgm4-jXCqkab2505f-7N0RVO9KpG0LsPY1FekIxGlZ-RdkF4V9Yl-pD28HAovRUbwl4TCuqPsf0ArXlg6Mlp5iFv68fQy591zy6OTPpiRcHHYWoJvq1ov7TfRcCOxj0k8XpHJGkA-Udq1eaPFOBD_ZgyHYpWlPys3HJM4_HAoeUNG12gVi0XEdcFwx1g9igHxhyKw6cspsnppagdnWi_DMtPDtDivlR6e2aJKvlr2jl5GOPwHCaJ1IsC2YNxg_8d2CPzD1JYgBKNmN")'}}></div>
                    <div>
                      <p className="text-lg font-medium leading-normal text-primary">Timeless Designs</p>
                      <p className="text-sm font-normal leading-relaxed">
                        Our designs are inspired by the timeless elegance of royalty, with a modern twist that makes them perfect for any occasion.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
          {/* Call to Action Section */}
          <section className="bg-background-light dark:bg-background-dark py-20 px-4 md:px-8 lg:px-16">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-primary mb-6">
                    Discover Your Signature Piece
                  </h2>
                  <div className="w-24 h-1 bg-primary mb-8 mx-auto"></div>
                  <p className="text-lg md:text-xl leading-relaxed text-text-light dark:text-text-dark max-w-2xl mx-auto">
                    Every queen deserves jewelry that tells her story. Explore our collections and find the pieces that speak to your soul.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link 
                    to="/products" 
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary text-background-light text-base font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors duration-300 min-w-[200px]"
                  >
                    Explore the Collection
                  </Link>
                  <Link 
                    to="/account" 
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary text-base font-bold leading-normal tracking-wide hover:bg-primary hover:text-background-light transition-colors duration-300 min-w-[200px]"
                  >
                    My Account
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default About;