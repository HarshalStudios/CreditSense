import React from 'react';
import { CreditCard, Calculator, AlertTriangle, BookOpen, Home } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'blog';
  onNavigateHome: () => void;
  onNavigateBlog: () => void;
  onNavigateToSection: (id: string) => void;
}

export function Navbar({
  currentPage,
  onNavigateHome,
  onNavigateBlog,
  onNavigateToSection,
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-40 bg-[#050816]/90 backdrop-blur-md border-b border-blue-900/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0 text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20">
              <CreditCard className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-['Space_Grotesk'] text-lg font-bold text-white tracking-tight whitespace-nowrap">
                Credit<span className="text-blue-400">Sense</span>
              </span>
              <span className="hidden lg:inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30 whitespace-nowrap">
                Personal Finance Tool
              </span>
            </div>
          </button>

          {/* Navigation Links: Home, Core Sections, and Dedicated Blog Page */}
          <div className="flex items-center gap-3 sm:gap-5 text-xs font-semibold text-slate-300">
            <button
              onClick={onNavigateHome}
              className={`transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 ${
                currentPage === 'home'
                  ? 'text-white border-blue-400'
                  : 'text-slate-300 border-transparent hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-blue-400" />
              <span>Home</span>
            </button>
            <button 
              onClick={() => onNavigateToSection('recommender')} 
              className="hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent"
            >
              <CreditCard className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden md:inline">Card Finder</span>
              <span className="md:hidden">Cards</span>
            </button>
            <button 
              onClick={() => onNavigateToSection('savings-calculator')} 
              className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent"
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">Savings</span>
              <span className="md:hidden">Savings</span>
            </button>
            <button 
              onClick={() => onNavigateToSection('interest-warning')} 
              className="hover:text-rose-400 transition-colors hidden sm:flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span>Warning</span>
            </button>
            <button 
              onClick={onNavigateBlog} 
              className={`transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 ${
                currentPage === 'blog'
                  ? 'text-white border-blue-400'
                  : 'text-slate-300 border-transparent hover:text-blue-300'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-300" />
              <span>Blog</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
