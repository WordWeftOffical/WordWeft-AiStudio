
import React, { useState, useMemo, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import GenrePage from './pages/GenrePage';
import BookDetailsPage from './pages/BookDetailsPage';
import ReaderPage from './pages/ReaderPage';
import WriterDashboard from './pages/WriterDashboard';
import { Navbar, BottomNav } from './components/Navigation';
import type { Theme } from './types';

export const ThemeContext = React.createContext<{ theme: Theme; setTheme: (theme: Theme) => void } | null>(null);

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'sepia');
    root.classList.add(theme);
  }, [theme]);

  const themeValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={themeValue}>
      <HashRouter>
        <div className="min-h-screen bg-background text-text-primary font-body">
          <Navbar />
          <main className="pt-[72px] pb-16 md:pb-0">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/genres" element={<GenrePage />} />
              <Route path="/book/:id" element={<BookDetailsPage />} />
              <Route path="/read/:id" element={<ReaderPage />} />
              <Route path="/write/*" element={<WriterDashboard />} />
              {/* Add other routes for library, profile etc. */}
            </Routes>
          </main>
          <BottomNav />
        </div>
      </HashRouter>
    </ThemeContext.Provider>
  );
};

export default App;
