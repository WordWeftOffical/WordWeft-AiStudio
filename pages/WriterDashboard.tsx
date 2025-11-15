
import React from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { PencilIcon, BookOpenIcon, SparklesIcon } from '../components/Icons';
import Button from '../components/ui/Button';

// Placeholder components for different dashboard pages
const DashboardOverview: React.FC = () => (
    <div>
        <h1 className="font-display text-4xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-l mt-l">
            <div className="bg-surface rounded-lg p-l shadow-light">
                <h2 className="font-display text-xl font-semibold">Create New Book</h2>
                <p className="text-text-secondary mt-s">Start your next masterpiece. Give it a title, a cover, and bring your story to life.</p>
                <Button className="mt-m">Start Writing</Button>
            </div>
             <div className="bg-surface rounded-lg p-l shadow-light">
                <h2 className="font-display text-xl font-semibold">Drafts</h2>
                <p className="text-5xl font-bold mt-s">3</p>
            </div>
             <div className="bg-surface rounded-lg p-l shadow-light">
                <h2 className="font-display text-xl font-semibold">Published</h2>
                <p className="text-5xl font-bold mt-s">1</p>
            </div>
        </div>
    </div>
);
const BookManager: React.FC = () => <div><h1 className="font-display text-4xl font-bold">My Books</h1></div>;

const ChapterEditor: React.FC = () => {
    // A simplified Notion-like editor
    const [blocks, setBlocks] = React.useState([
        { id: 1, type: 'h1', content: 'The Journey Begins' },
        { id: 2, type: 'p', content: 'It was a dark and stormy night... The wind howled through the eaves of the old inn, a lonely sentinel on the desolate moor. Inside, a single candle flickered, casting long, dancing shadows on the walls.' }
    ]);
    
    return (
        <div>
            <div className="sticky top-[72px] bg-background/80 backdrop-blur-md py-m z-20 flex justify-between items-center">
                <h1 className="font-display text-2xl font-bold">Chapter Editor</h1>
                <div className="flex items-center gap-m">
                    <span className="text-sm text-text-muted">Autosaved</span>
                    <Button variant="primary">Publish</Button>
                </div>
            </div>
            <div className="max-w-3xl mx-auto py-l">
                {blocks.map(block => (
                    <div key={block.id} className="mb-s">
                        {React.createElement(block.type, {
                            contentEditable: true,
                            suppressContentEditableWarning: true,
                            className: `outline-none focus:bg-primary-accent/10 p-1 rounded-sm ${block.type === 'h1' ? 'font-display text-4xl font-bold' : 'text-lg leading-relaxed'}`,
                            children: block.content
                        })}
                    </div>
                ))}
            </div>
        </div>
    )
};

const WritingTools: React.FC = () => <div><h1 className="font-display text-4xl font-bold">Writing Tools</h1></div>;

const sidebarLinks = [
    { path: '', label: 'Dashboard', icon: BookOpenIcon },
    { path: 'books', label: 'Books', icon: BookOpenIcon },
    { path: 'editor', label: 'Editor', icon: PencilIcon },
    { path: 'tools', label: 'AI Tools', icon: SparklesIcon },
];

const WriterDashboard: React.FC = () => {
    const location = useLocation();
    
    // This resolves the base path for nested NavLinks
    const baseWriterPath = '/write'; 

    return (
        <div className="flex min-h-[calc(100vh-72px)]">
            {/* Sidebar */}
            <aside className="w-64 bg-surface dark:bg-black/20 border-r border-divider p-l hidden md:block">
                <nav className="flex flex-col gap-s">
                    {sidebarLinks.map(link => (
                        <NavLink
                            key={link.path}
                            to={`${baseWriterPath}/${link.path}`}
                            end={link.path === ''}
                            className={({ isActive }) => 
                                `flex items-center gap-m p-s rounded-lg font-display font-medium transition-colors ${
                                    isActive ? 'bg-primary-accent/10 text-primary-accent' : 'text-text-secondary hover:bg-black/5'
                                }`
                            }
                        >
                            <link.icon className="w-5 h-5" />
                            <span>{link.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-l md:p-xl overflow-y-auto">
                <Routes>
                    <Route index element={<DashboardOverview />} />
                    <Route path="books" element={<BookManager />} />
                    <Route path="editor" element={<ChapterEditor />} />
                    <Route path="tools" element={<WritingTools />} />
                </Routes>
            </main>
        </div>
    );
};

export default WriterDashboard;
