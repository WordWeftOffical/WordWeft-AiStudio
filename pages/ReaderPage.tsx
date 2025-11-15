
import React, { useState, useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ThemeContext } from '../App';
import { MOCK_BOOKS } from '../constants';
import { SunIcon, MoonIcon, BookmarkIcon } from '../components/Icons';

const ReaderPage: React.FC = () => {
  const { id } = useParams();
  const themeContext = useContext(ThemeContext);
  const [fontSize, setFontSize] = useState(18);
  const book = MOCK_BOOKS.find(b => b.id === id);

  const handleFontSizeChange = (increment: number) => {
    setFontSize(prev => Math.max(12, Math.min(32, prev + increment)));
  };

  useEffect(() => {
    // Hide main nav on reader page for immersion
    const header = document.querySelector('header');
    const bottomNav = document.querySelector('nav:last-of-type');
    if (header) header.style.display = 'none';
    if (bottomNav) (bottomNav as HTMLElement).style.display = 'none';

    return () => {
        if (header) header.style.display = '';
        if (bottomNav) (bottomNav as HTMLElement).style.display = '';
    }
  }, []);


  if (!book) return <div>Loading book...</div>;

  const content = book.chapters.length > 0 ? book.chapters[0].content : "This book has no content yet.";
  
  return (
    <div className="fixed inset-0 bg-background text-text-primary transition-colors duration-300">
        {/* Top Progress Bar */}
        <div className="fixed top-0 left-0 right-0 h-1 bg-divider">
            <div className="h-full bg-primary-accent" style={{ width: '15%' }}></div>
        </div>

        {/* Content */}
        <div className="font-body max-w-3xl mx-auto px-m py-24 overflow-y-auto h-full" style={{ fontSize: `${fontSize}px`, lineHeight: 1.7 }}>
            <h1 className="font-display text-4xl font-bold mb-xl">{book.title}</h1>
            <h2 className="font-display text-2xl font-semibold mb-xl">{book.chapters[0]?.title}</h2>
            
            <p className="mb-l">{content}</p>
            <p className="mb-l">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. Aliquam consequat.</p>
        </div>

        {/* Floating Toolbar */}
        <div className="fixed top-l right-l z-50 flex flex-col gap-s">
            <div className="p-2 bg-surface rounded-lg shadow-light border border-divider flex flex-col gap-1">
                <button onClick={() => handleFontSizeChange(2)} className="w-10 h-10 flex items-center justify-center text-text-secondary hover:bg-black/5 rounded-md">A+</button>
                <button onClick={() => handleFontSizeChange(-2)} className="w-10 h-10 flex items-center justify-center text-text-secondary hover:bg-black/5 rounded-md">A-</button>
            </div>
            <div className="p-2 bg-surface rounded-lg shadow-light border border-divider flex flex-col gap-1">
                <button onClick={() => themeContext?.setTheme('light')} className={`w-10 h-10 flex items-center justify-center rounded-md ${themeContext?.theme === 'light' ? 'bg-primary-accent text-white' : 'text-text-secondary hover:bg-black/5'}`}>
                    <SunIcon className="w-5 h-5" />
                </button>
                <button onClick={() => themeContext?.setTheme('dark')} className={`w-10 h-10 flex items-center justify-center rounded-md ${themeContext?.theme === 'dark' ? 'bg-primary-accent text-white' : 'text-text-secondary hover:bg-black/5'}`}>
                    <MoonIcon className="w-5 h-5" />
                </button>
                 <button onClick={() => themeContext?.setTheme('sepia')} className={`w-10 h-10 flex items-center justify-center rounded-md ${themeContext?.theme === 'sepia' ? 'bg-primary-accent text-white' : 'text-text-secondary hover:bg-black/5'}`}>
                    <div className="w-5 h-5 rounded-full bg-[#FBF5EB] border border-divider"></div>
                </button>
            </div>
             <div className="p-2 bg-surface rounded-lg shadow-light border border-divider flex flex-col gap-1">
                <button className="w-10 h-10 flex items-center justify-center text-text-secondary hover:bg-black/5 rounded-md">
                    <BookmarkIcon className="w-5 h-5" />
                </button>
             </div>
        </div>
    </div>
  );
};

export default ReaderPage;
