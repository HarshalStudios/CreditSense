import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SimpleCardRecommender } from './components/SimpleCardRecommender';
import { SimpleSavingsCalculator } from './components/SimpleSavingsCalculator';
import { SimpleInterestWarning } from './components/SimpleInterestWarning';
import { ProjectBlogSection } from './components/ProjectBlogSection';
import { SimpleFooter } from './components/SimpleFooter';

function isBlogUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  return hash === '#/blog' || hash === '#blog' || path === '/blog';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'blog'>(() =>
    isBlogUrl() ? 'blog' : 'home'
  );

  const [calculatorPreset, setCalculatorPreset] = useState<{
    cardName: string;
    rewardRate: number;
    annualFee: number;
    waiverSpend: number;
  }>({
    cardName: 'Cashback SBI Card (5% Online)',
    rewardRate: 5,
    annualFee: 999,
    waiverSpend: 200000,
  });

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(isBlogUrl() ? 'blog' : 'home');
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    if (window.location.hash || window.location.pathname === '/blog') {
      window.history.pushState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlog = () => {
    setCurrentPage('blog');
    if (window.location.hash !== '#/blog') {
      window.location.hash = '#/blog';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHomeSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      if (window.location.hash || window.location.pathname === '/blog') {
        window.history.pushState(null, '', '/');
      }
      setTimeout(() => scrollToSection(sectionId), 60);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleSelectCardForCalculator = (
    cardName: string,
    rewardRate: number,
    annualFee: number,
    waiverSpend: number
  ) => {
    setCalculatorPreset({ cardName, rewardRate, annualFee, waiverSpend });
  };

  return (
    <div className="min-h-screen bg-[#050816] text-[#e6f1ff] selection:bg-blue-500/30 selection:text-blue-200 flex flex-col justify-between font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. Sticky Navigation Header */}
      <Navbar
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigateBlog={navigateToBlog}
        onNavigateToSection={navigateToHomeSection}
      />

      {/* Main Content: Dedicated Home Page OR Dedicated Blog Page */}
      <main id="main-content" className="flex-grow">
        {currentPage === 'blog' ? (
          <ProjectBlogSection
            onNavigateHome={navigateToHome}
            onNavigateToSection={navigateToHomeSection}
          />
        ) : (
          <>
            {/* Simple Hero Section */}
            <HeroSection onStart={() => scrollToSection('recommender')} />

            {/* Core Feature 1: Card Recommendation (Top 1-2 Cards) */}
            <SimpleCardRecommender onSelectCardForCalculator={handleSelectCardForCalculator} />

            {/* Core Feature 2: Simple Savings Calculator */}
            <SimpleSavingsCalculator
              key={`${calculatorPreset.cardName}-${calculatorPreset.rewardRate}`}
              selectedCardName={calculatorPreset.cardName}
              defaultRewardRate={calculatorPreset.rewardRate}
              defaultAnnualFee={calculatorPreset.annualFee}
              defaultWaiverSpend={calculatorPreset.waiverSpend}
            />

            {/* Core Feature 3: Simple Interest & Debt Warning */}
            <SimpleInterestWarning />
          </>
        )}
      </main>

      {/* Clean Academic Footer */}
      <SimpleFooter
        onNavigateHome={navigateToHome}
        onNavigateBlog={navigateToBlog}
        onNavigateToSection={navigateToHomeSection}
      />
    </div>
  );
}
