import React from 'react';
import HeroSection from '../components/HeroSection';
import Categories from '../components/Categories';
import BestSellers from '../components/BestSellers';
import Newsletter from '../components/Newsletter';

const LandingPage: React.FC = () => {
  return (
    <main className="w-full">
      <HeroSection />
      <div className="px-4 md:px-10 lg:px-40">
        <Categories />
        <BestSellers />
        <Newsletter />
      </div>
    </main>
  );
};

export default LandingPage;