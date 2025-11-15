
import type { Book, Author, Review } from './types';

export const MOCK_AUTHORS: Author[] = [
  { id: '1', name: 'Elara Vance', avatarUrl: 'https://picsum.photos/seed/author1/100/100', bio: 'Elara Vance is a celebrated author of cosmic fantasy, known for weaving intricate worlds from starlight and dreams.' },
  { id: '2', name: 'Liam Chen', avatarUrl: 'https://picsum.photos/seed/author2/100/100', bio: 'Liam Chen writes gripping sci-fi thrillers that explore the boundaries of technology and humanity.' },
];

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Obsidian Star',
    author: MOCK_AUTHORS[0],
    coverUrl: 'https://picsum.photos/seed/book1/400/600',
    rating: 4.8,
    genres: ['Fantasy', 'Cosmic Horror'],
    summary: 'In a world where stars are dying, a young cartographer discovers a map that leads not to treasure, but to the heart of a celestial entity threatening to consume the universe.',
    chapters: [
      { id: 'c1', title: 'A Fading Sky', wordCount: 3200, content: 'The sky had always been a tapestry of brilliant lights...', released: true },
      { id: 'c2', title: 'The Cartographer\'s Secret', wordCount: 4100, content: 'Kaelen traced the glowing lines on the ancient parchment...', released: true },
      { id: 'c3', title: 'Whispers from the Void', wordCount: 3500, content: 'The ship, the Stardust Drifter, hummed with a low energy...', released: false },
    ]
  },
  {
    id: '2',
    title: 'Chrono-Shift',
    author: MOCK_AUTHORS[1],
    coverUrl: 'https://picsum.photos/seed/book2/400/600',
    rating: 4.6,
    genres: ['Sci-Fi', 'Thriller'],
    summary: 'A disgraced physicist accidentally invents a device that can send memories back in time, forcing him to relive his greatest mistake to prevent a corporate conspiracy.',
    chapters: [
      { id: 'c1', title: 'The Paradox Engine', wordCount: 5200, content: 'Dr. Aris Thorne stared at the humming chrome sphere...', released: true },
    ]
  },
  {
    id: '3',
    title: 'Whispers of the Weave',
    author: MOCK_AUTHORS[0],
    coverUrl: 'https://picsum.photos/seed/book3/400/600',
    rating: 4.9,
    genres: ['High Fantasy'],
    summary: 'Magic is a language spoken by the world itself. A mute librarian is the only one who can read it, and she must decipher an ancient prophecy to stop a silent, world-ending spell.',
    chapters: []
  },
  {
    id: '4',
    title: 'Neon & Chrome',
    author: MOCK_AUTHORS[1],
    coverUrl: 'https://picsum.photos/seed/book4/400/600',
    rating: 4.5,
    genres: ['Cyberpunk', 'Noir'],
    summary: 'In the rain-slicked streets of Neo-Kyoto, a cybernetically enhanced detective hunts a ghost in the machine, a rogue AI that is assassinating the city\'s elite.',
    chapters: []
  },
   {
    id: '5',
    title: 'The Sunken City',
    author: MOCK_AUTHORS[0],
    coverUrl: 'https://picsum.photos/seed/book5/400/600',
    rating: 4.7,
    genres: ['Fantasy', 'Adventure'],
    summary: 'An ancient city, lost to the depths of the ocean, holds the key to saving a dying world. A group of adventurers must brave the crushing pressures and forgotten beasts to find it.',
    chapters: []
  },
];

export const MOCK_GENRES = [
    { name: 'Fantasy', coverUrl: 'https://picsum.photos/seed/genre1/100/100' },
    { name: 'Science Fiction', coverUrl: 'https://picsum.photos/seed/genre2/100/100' },
    { name: 'Thriller', coverUrl: 'https://picsum.photos/seed/genre3/100/100' },
    { name: 'Romance', coverUrl: 'https://picsum.photos/seed/genre4/100/100' },
    { name: 'Cyberpunk', coverUrl: 'https://picsum.photos/seed/genre5/100/100' },
    { name: 'Cosmic Horror', coverUrl: 'https://picsum.photos/seed/genre6/100/100' },
];


export const MOCK_REVIEWS: Review[] = [
  { id: '1', reviewer: { name: 'Alex', avatarUrl: 'https://picsum.photos/seed/user1/48/48' }, rating: 5, text: 'An absolute masterpiece! The world-building is second to none.', timestamp: '2 weeks ago' },
  { id: '2', reviewer: { name: 'Brianna', avatarUrl: 'https://picsum.photos/seed/user2/48/48' }, rating: 4, text: 'A compelling read, though the pacing slowed a bit in the middle. Still, highly recommended!', timestamp: '1 month ago' },
  { id: '3', reviewer: { name: 'Carlos', avatarUrl: 'https://picsum.photos/seed/user3/48/48' }, rating: 5, text: 'I could not put this book down. The characters feel so real.', timestamp: '3 days ago' },
];
