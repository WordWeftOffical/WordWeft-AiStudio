
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_BOOKS } from '../constants';
import type { Book } from '../types';
import { GridIcon, ListIcon, ChevronDownIcon } from '../components/Icons';
import Button from '../components/ui/Button';

const BookGridCard: React.FC<{ book: Book }> = ({ book }) => (
    <Link to={`/book/${book.id}`} className="block group">
        <div className="aspect-[2/3] w-full bg-surface rounded-lg overflow-hidden shadow-light group-hover:shadow-hover transform group-hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
            <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
        </div>
        <div className="mt-s">
            <h3 className="font-display font-bold text-base text-text-primary truncate">{book.title}</h3>
            <p className="text-sm text-text-secondary">{book.author.name}</p>
        </div>
    </Link>
);

const BookListCard: React.FC<{ book: Book }> = ({ book }) => (
    <Link to={`/book/${book.id}`} className="flex gap-m p-m bg-surface rounded-lg shadow-light hover:shadow-hover transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
        <img src={book.coverUrl} alt={book.title} className="w-24 h-36 object-cover rounded-md flex-shrink-0" />
        <div className="flex flex-col">
            <h3 className="font-display font-bold text-xl text-text-primary">{book.title}</h3>
            <p className="text-base text-text-secondary mt-1">{book.author.name}</p>
            <p className="text-sm text-text-muted mt-s line-clamp-2">{book.summary}</p>
            <div className="flex gap-xs mt-auto pt-s">
                {book.genres.map(g => <span key={g} className="text-xs bg-divider text-text-secondary px-2 py-1 rounded-full">{g}</span>)}
            </div>
        </div>
    </Link>
);


const GenrePage: React.FC = () => {
    const [view, setView] = useState<'grid' | 'list'>('grid');

    return (
        <div className="container mx-auto px-m py-l">
            {/* Header */}
            <header className="text-center py-xl">
                <h1 className="font-display text-5xl font-bold">Fantasy</h1>
                <p className="mt-s text-lg text-text-secondary max-w-2xl mx-auto">
                    Explore worlds of magic, myth, and adventure. From epic high fantasy to grounded urban tales, find your next escape.
                </p>
            </header>

            {/* Filters Bar */}
            <div className="sticky top-[72px] z-30 bg-background/80 backdrop-blur-md py-m -mx-m px-m mb-l border-b border-divider">
                <div className="flex flex-wrap items-center justify-between gap-m">
                    <div className="flex items-center gap-s">
                        <Button variant="secondary" className="!py-2 !px-3">Sort by: Newest <ChevronDownIcon className="w-4 h-4 ml-2" /></Button>
                        {/* More filter buttons can go here */}
                    </div>
                    <div className="flex items-center gap-s">
                        <p className="text-sm font-medium text-text-secondary hidden sm:block">View:</p>
                        <button onClick={() => setView('grid')} className={`p-2 rounded-md ${view === 'grid' ? 'bg-primary-accent text-white' : 'bg-surface text-text-secondary'}`}>
                            <GridIcon className="w-5 h-5" />
                        </button>
                        <button onClick={() => setView('list')} className={`p-2 rounded-md ${view === 'list' ? 'bg-primary-accent text-white' : 'bg-surface text-text-secondary'}`}>
                            <ListIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            {view === 'grid' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-l">
                    {MOCK_BOOKS.map(book => <BookGridCard key={book.id} book={book} />)}
                </div>
            ) : (
                <div className="flex flex-col gap-m max-w-4xl mx-auto">
                    {MOCK_BOOKS.map(book => <BookListCard key={book.id} book={book} />)}
                </div>
            )}
        </div>
    );
};

export default GenrePage;
