
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_BOOKS, MOCK_REVIEWS } from '../constants';
import Button from '../components/ui/Button';
import { ChevronDownIcon } from '../components/Icons';
import type { Chapter } from '../types';

const ChapterItem: React.FC<{ chapter: Chapter, index: number }> = ({ chapter, index }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-divider">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-m text-left">
                <div className="flex items-center">
                    <span className="text-text-muted w-8">{index + 1}.</span>
                    <span className="font-display font-medium text-text-primary">{chapter.title}</span>
                </div>
                <div className="flex items-center gap-m">
                    <span className="text-sm text-text-muted">{chapter.wordCount.toLocaleString()} words</span>
                    <ChevronDownIcon className={`w-5 h-5 text-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>
            {isOpen && (
                <div className="pb-m pl-8">
                    <p className="text-text-secondary mb-m">A short description of the chapter would go here, giving a little teaser.</p>
                    <Button>Read Chapter</Button>
                </div>
            )}
        </div>
    )
};

const BookDetailsPage: React.FC = () => {
    const { id } = useParams();
    const book = MOCK_BOOKS.find(b => b.id === id);

    if (!book) {
        return <div className="text-center py-20">Book not found.</div>;
    }

    return (
        <div className="animate-fadeIn">
            {/* Hero */}
            <section className="bg-surface dark:bg-black/20">
                <div className="container mx-auto px-m py-xxl">
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-xl">
                        <div className="md:col-span-1 lg:col-span-1">
                            <img src={book.coverUrl} alt={book.title} className="w-full max-w-xs mx-auto aspect-[2/3] object-cover rounded-lg shadow-lg" />
                        </div>
                        <div className="md:col-span-2 lg:col-span-3">
                            <div className="flex items-center gap-s">
                                {book.genres.map(g => <span key={g} className="text-sm font-medium text-primary-accent">{g}</span>)}
                            </div>
                            <h1 className="font-display text-4xl md:text-5xl font-bold mt-s">{book.title}</h1>
                            <p className="text-xl text-text-secondary mt-2">by <span className="font-semibold text-text-primary">{book.author.name}</span></p>
                            
                            {/* Rating */}
                            <div className="flex items-center gap-2 mt-m">
                                <span className="text-lg font-bold text-yellow-500">★ {book.rating.toFixed(1)}</span>
                                <span className="text-text-muted">/ 5.0</span>
                            </div>
                            
                            <p className="mt-l text-text-secondary text-base leading-relaxed max-w-3xl">{book.summary}</p>
                            
                            <div className="flex flex-wrap items-center gap-m mt-xl">
                                <Link to={`/read/${book.id}`}><Button variant="primary" className="px-xl py-3 text-lg">Start Reading</Button></Link>
                                <Button variant="secondary" className="px-xl py-3 text-lg">Add to Library</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <div className="container mx-auto px-m py-xxl grid lg:grid-cols-3 gap-xl">
                {/* Chapter List */}
                <div className="lg:col-span-2">
                    <h2 className="font-display text-3xl font-bold mb-m">Chapters</h2>
                    <div className="bg-surface rounded-lg shadow-light p-s">
                        {book.chapters.map((ch, i) => <ChapterItem key={ch.id} chapter={ch} index={i} />)}
                        {!book.chapters.length && <p className="p-m text-center text-text-muted">Chapters coming soon.</p>}
                    </div>
                </div>
                
                {/* Author & Reviews */}
                <div className="lg:col-span-1 flex flex-col gap-xl">
                     {/* Author Info */}
                     <div>
                        <h2 className="font-display text-3xl font-bold mb-m">About the Author</h2>
                        <div className="bg-surface p-l rounded-lg shadow-light flex flex-col items-center text-center">
                            <img src={book.author.avatarUrl} alt={book.author.name} className="w-24 h-24 rounded-full object-cover -mt-16 border-4 border-surface" />
                            <h3 className="font-display text-xl font-bold mt-m">{book.author.name}</h3>
                            <p className="text-sm text-text-secondary mt-m">{book.author.bio}</p>
                            <Button variant="ghost" className="mt-l">View Profile</Button>
                        </div>
                    </div>
                    {/* Reviews */}
                    <div>
                        <h2 className="font-display text-3xl font-bold mb-m">Reviews</h2>
                        <div className="flex flex-col gap-m">
                            {MOCK_REVIEWS.map(review => (
                                <div key={review.id} className="bg-surface p-m rounded-lg shadow-light">
                                    <div className="flex items-center gap-m">
                                        <img src={review.reviewer.avatarUrl} alt={review.reviewer.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-display font-semibold">{review.reviewer.name}</p>
                                            <p className="text-sm text-yellow-500">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</p>
                                        </div>
                                    </div>
                                    <p className="mt-m text-text-secondary">{review.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetailsPage;
