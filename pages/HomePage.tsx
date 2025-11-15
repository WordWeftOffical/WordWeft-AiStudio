
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { MOCK_BOOKS, MOCK_GENRES, MOCK_AUTHORS } from '../constants';
import { SearchIcon } from '../components/Icons';
import type { Book, Author } from '../types';

const BookCard: React.FC<{ book: Book }> = ({ book }) => (
  <Link to={`/book/${book.id}`} className="block group w-48 flex-shrink-0">
    <div className="aspect-[2/3] w-full bg-surface rounded-lg overflow-hidden shadow-light group-hover:shadow-hover transform group-hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
      <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
    </div>
    <div className="mt-s">
      <h3 className="font-display font-bold text-base text-text-primary truncate">{book.title}</h3>
      <p className="text-sm text-text-secondary">{book.author.name}</p>
    </div>
  </Link>
);

const GenreTile: React.FC<{ genre: { name: string, coverUrl: string } }> = ({ genre }) => (
    <div className="relative rounded-lg overflow-hidden aspect-square p-m flex items-end bg-gray-200 group transition-all duration-300 hover:scale-105">
        <img src={genre.coverUrl} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" alt={genre.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <h3 className="relative text-white font-display font-bold text-xl">{genre.name}</h3>
    </div>
);

const AuthorCard: React.FC<{ author: Author }> = ({ author }) => (
    <div className="flex flex-col items-center text-center group">
        <div className="relative w-24 h-24">
            <img src={author.avatarUrl} alt={author.name} className="w-full h-full rounded-full object-cover"/>
            <div className="absolute inset-0 rounded-full bg-primary-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        <h3 className="mt-m font-display font-semibold text-text-primary">{author.name}</h3>
        <p className="text-sm text-text-secondary">View Profile</p>
    </div>
);

const FloatingBookCovers: React.FC = () => {
  const coversRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!coversRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;

      coversRef.current.querySelectorAll<HTMLDivElement>('[data-depth]').forEach(el => {
        const depth = parseFloat(el.dataset.depth || '0');
        const x = -xPercent * depth * 20;
        const y = -yPercent * depth * 20;
        el.style.transform = `translate(${x}px, ${y}px) rotate(${el.dataset.rotate}deg)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const bookCovers = MOCK_BOOKS.slice(0, 5);
  const positions = [
    { top: '10%', left: '60%', rotate: -5, depth: 0.3 },
    { top: '25%', left: '85%', rotate: 8, depth: 0.6 },
    { top: '55%', left: '70%', rotate: 3, depth: 0.4 },
    { top: '70%', left: '90%', rotate: -10, depth: 0.8 },
    { top: '0%', left: '95%', rotate: 12, depth: 0.5 },
  ];

  return (
    <div ref={coversRef} className="absolute inset-0 opacity-20 md:opacity-100">
      {bookCovers.map((book, i) => (
        <div key={book.id} data-depth={positions[i].depth} data-rotate={positions[i].rotate} style={{ top: positions[i].top, left: positions[i].left }} className="absolute w-32 aspect-[2/3] rounded-md shadow-lg transition-transform duration-300 ease-out">
          <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover rounded-md" />
        </div>
      ))}
    </div>
  )
}

const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-white to-primary-accent/5 dark:from-background dark:to-primary-accent/10">
        <div className="container mx-auto px-m z-10">
          <div className="max-w-xl">
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-text-primary leading-tight">Read. Write. Grow.</h1>
            <p className="mt-l text-lg text-text-secondary max-w-lg">
              Discover captivating stories from a universe of authors, and find the tools to bring your own worlds to life. Your next chapter starts here.
            </p>
            <div className="mt-xl flex items-center gap-m">
              <Button variant="primary" className="px-l py-m text-lg">Start Reading</Button>
              <Button variant="ghost" className="px-l py-m text-lg">Start Writing</Button>
            </div>
          </div>
        </div>
        <FloatingBookCovers />
      </section>

      {/* Search Bar Section */}
      <section className="py-xxl -mt-16 relative z-20">
        <div className="container mx-auto px-m">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-text-muted" />
              <input 
                type="text" 
                placeholder="Search for books, authors, or genres..." 
                className="w-full h-16 bg-surface rounded-full pl-16 pr-6 font-display text-lg shadow-light focus:shadow-hover focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Trending Books */}
      <section className="py-xxl">
        <div className="container mx-auto px-m">
          <h2 className="font-display text-4xl font-bold text-text-primary">Trending Books</h2>
          <div className="mt-xl">
            <div className="flex gap-l overflow-x-auto pb-m -mx-m px-m no-scrollbar">
              {MOCK_BOOKS.map(book => <BookCard key={book.id} book={book} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Top Genres */}
      <section className="py-xxl bg-surface dark:bg-black/20">
          <div className="container mx-auto px-m">
              <h2 className="font-display text-4xl font-bold text-text-primary text-center">Explore Top Genres</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-m mt-xl max-w-6xl mx-auto">
                  {MOCK_GENRES.map(genre => <GenreTile key={genre.name} genre={genre} />)}
              </div>
          </div>
      </section>

      {/* Featured Authors */}
      <section className="py-xxl">
          <div className="container mx-auto px-m">
              <h2 className="font-display text-4xl font-bold text-text-primary text-center">Featured Authors</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-l mt-xl max-w-4xl mx-auto">
                  {MOCK_AUTHORS.map(author => <AuthorCard key={author.id} author={author} />)}
              </div>
          </div>
      </section>

      {/* TODO: Add Footer Component */}
    </div>
  );
};

export default HomePage;
