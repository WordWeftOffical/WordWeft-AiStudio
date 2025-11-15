
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AetheriumLogo, SearchIcon, BellIcon, HomeIcon, BookOpenIcon, PencilIcon, UserIcon } from './Icons';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/genres', label: 'Genres' },
  { path: '/library', label: 'Library' },
  { path: '/write', label: 'Write' },
];

const mobileNavLinks = [
  { path: '/', label: 'Home', icon: HomeIcon },
  { path: '/genres', label: 'Genres', icon: BookOpenIcon },
  { path: '/write', label: 'Write', icon: PencilIcon },
  { path: '/library', label: 'Library', icon: BookOpenIcon },
  { path: '/profile', label: 'Profile', icon: UserIcon },
];

const NavItem: React.FC<{ path: string; label: string }> = ({ path, label }) => (
  <NavLink
    to={path}
    className={({ isActive }) =>
      `font-display text-base font-medium transition-colors duration-250 ${
        isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
      }`
    }
  >
    {label}
  </NavLink>
);

const MobileNavItem: React.FC<{ path: string; label: string; icon: React.FC<{ className?: string }> }> = ({ path, label, icon: Icon }) => (
     <NavLink
        to={path}
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors duration-250 ${
            isActive ? 'text-primary-accent' : 'text-text-muted hover:text-primary-accent'
          }`
        }
      >
        <Icon className="w-6 h-6" />
        <span className="text-xs font-medium">{label}</span>
      </NavLink>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${isScrolled ? 'bg-surface/80 shadow-light backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-m flex items-center justify-between h-full">
        {/* Left */}
        <NavLink to="/" className="text-text-primary">
          <AetheriumLogo className="h-6" />
        </NavLink>

        {/* Center (Desktop) */}
        <nav className="hidden md:flex items-center gap-l">
          {navLinks.map((link) => (
            <NavItem key={link.path} {...link} />
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-m">
          <button className="p-2 rounded-full text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors">
            <SearchIcon className="w-6 h-6" />
          </button>
          <button className="hidden md:block p-2 rounded-full text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors">
            <BellIcon className="w-6 h-6" />
          </button>
          <button>
            <img src="https://picsum.photos/seed/avatar/40/40" alt="Profile" className="w-10 h-10 rounded-full border-2 border-surface" />
          </button>
        </div>
      </div>
    </header>
  );
};

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 bg-surface/90 backdrop-blur-lg border-t border-divider md:hidden">
      <div className="flex justify-around items-center h-full px-s">
        {mobileNavLinks.map((link) => (
          <MobileNavItem key={link.path} {...link} />
        ))}
      </div>
    </nav>
  );
};
