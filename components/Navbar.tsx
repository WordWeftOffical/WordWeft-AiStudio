
import React, { useState, useEffect } from 'react';
import type { NavigateTo } from '../types';
import { HomeIcon, BookOpenIcon, PencilSquareIcon, UserCircleIcon, Squares2X2Icon } from './icons/Icons';

interface NavbarProps {
  navigateTo: NavigateTo;
}

export const Navbar: React.FC<NavbarProps> = ({ navigateTo }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', action: () => { window.location.hash = '/'; navigateTo({ name: 'home' }); }, icon: HomeIcon },
    { label: 'Genres', action: () => { window.location.hash = '/category'; navigateTo({ name: 'category', genre: null }); }, icon: Squares2X2Icon },
    { label: 'Library', action: () => alert('Library coming soon!'), icon: BookOpenIcon },
    { label: 'Write', action: () => { window.location.hash = '/write'; navigateTo({ name: 'writer-dashboard' }); }, icon: PencilSquareIcon },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${isScrolled ? 'bg-surface/80 backdrop-blur-lg shadow-soft' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#/" onClick={() => navigateTo({ name: 'home' })} className="font-sans font-bold text-2xl text-primary tracking-tighter">
            Aetherium
          </a>
          <nav className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.label} href="#" onClick={(e) => { e.preventDefault(); link.action(); }} className="font-sans text-sm font-medium text-text-body hover:text-accent transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <UserCircleIcon className="w-6 h-6 text-text-body" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navbar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-surface/90 backdrop-blur-lg border-t border-gray-200/80 z-50">
        <nav className="h-full flex justify-around items-center">
          {navLinks.map((link) => (
            <button key={link.label} onClick={link.action} className="flex flex-col items-center justify-center space-y-1 text-text-body hover:text-accent transition-colors">
              <link.icon className="w-6 h-6" />
              <span className="text-xs font-sans">{link.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};
