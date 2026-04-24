export interface Book {
  id: string;
  title: string;
  author: string;
  status: 'reading' | 'completed' | 'wishlist';
  progress: number;
  spineColor: string;
  dateStarted?: string;
  dateFinished?: string;
  rating?: number;
  notes?: string;
}

export interface Quote {
  id: string;
  text: string;
  book: string;
  author: string;
  favorite: boolean;
}

export interface VocabWord {
  id: string;
  word: string;
  definition: string;
  book: string;
  letter: string;
}

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    status: 'completed',
    progress: 100,
    spineColor: '#c5d4bb',
    dateStarted: 'Jan 15, 2024',
    dateFinished: 'Feb 3, 2024',
    rating: 5,
    notes: "A beautiful story about renewal and the healing power of nature. Mary's transformation alongside the garden is deeply moving. I found myself rereading certain passages just to linger in the imagery.",
  },
  {
    id: '2',
    title: 'The Night Circus',
    author: 'Erin Morgenstern',
    status: 'reading',
    progress: 67,
    spineColor: '#b8c8d8',
    dateStarted: 'Mar 10, 2024',
  },
  {
    id: '3',
    title: 'Rebecca',
    author: 'Daphne du Maurier',
    status: 'reading',
    progress: 32,
    spineColor: '#e8c5b8',
    dateStarted: 'Mar 20, 2024',
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    status: 'completed',
    progress: 100,
    spineColor: '#c9a882',
    dateStarted: 'Nov 1, 2023',
    dateFinished: 'Nov 28, 2023',
    rating: 5,
    notes: "Witty, elegant, and completely timeless. Elizabeth Bennet is one of literature's finest heroines — her refusal to compromise who she is feels just as radical today as it must have then.",
  },
  {
    id: '5',
    title: 'A Room with a View',
    author: 'E.M. Forster',
    status: 'wishlist',
    progress: 0,
    spineColor: '#c5d4bb',
  },
  {
    id: '6',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    status: 'completed',
    progress: 100,
    spineColor: '#b8c8d8',
    dateStarted: 'Feb 14, 2024',
    dateFinished: 'Feb 15, 2024',
    rating: 4,
    notes: 'Deceptively simple. Read it in an afternoon and thought about it for weeks.',
  },
  {
    id: '7',
    title: 'Middlemarch',
    author: 'George Eliot',
    status: 'wishlist',
    progress: 0,
    spineColor: '#e8c5b8',
  },
  {
    id: '8',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    status: 'completed',
    progress: 100,
    spineColor: '#c9a882',
    dateStarted: 'Oct 5, 2023',
    dateFinished: 'Oct 22, 2023',
    rating: 5,
  },
];

export const mockQuotes: Quote[] = [
  {
    id: '1',
    text: "At first people refuse to believe that a strange new thing can be done, then they begin to hope it can be done, then they see it can be done — then it is done and all the world wonders why it was not done centuries ago.",
    book: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    favorite: true,
  },
  {
    id: '2',
    text: "I am no bird; and no net ensnares me: I am a free human being with an independent will.",
    book: 'Jane Eyre',
    author: 'Charlotte Brontë',
    favorite: false,
  },
  {
    id: '3',
    text: "We are all fools in love.",
    book: 'Pride and Prejudice',
    author: 'Jane Austen',
    favorite: true,
  },
  {
    id: '4',
    text: "The circus arrives without warning. No announcements precede it, no paper notices on downtown posts and billboards, no mentions or advertisements in local newspapers. It is simply there, when yesterday it was not.",
    book: 'The Night Circus',
    author: 'Erin Morgenstern',
    favorite: false,
  },
  {
    id: '5',
    text: "Last night I dreamt I went to Manderley again.",
    book: 'Rebecca',
    author: 'Daphne du Maurier',
    favorite: true,
  },
  {
    id: '6',
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    book: 'Pride and Prejudice',
    author: 'Jane Austen',
    favorite: false,
  },
  {
    id: '7',
    text: "It does not do to dwell on dreams and forget to live.",
    book: "Harry Potter and the Philosopher's Stone",
    author: 'J.K. Rowling',
    favorite: true,
  },
  {
    id: '8',
    text: "All that is gold does not glitter, not all those who wander are lost.",
    book: 'The Fellowship of the Ring',
    author: 'J.R.R. Tolkien',
    favorite: false,
  },
];

export const mockVocabulary: VocabWord[] = [
  { id: '1',  word: 'Aureate',     definition: 'Made of or having the color of gold; denoting a florid literary style.',       book: 'The Night Circus',    letter: 'A' },
  { id: '2',  word: 'Crepuscular', definition: 'Of, resembling, or relating to twilight.',                                      book: 'Rebecca',             letter: 'C' },
  { id: '3',  word: 'Effulgent',   definition: 'Radiant; shining brilliantly.',                                                  book: 'The Night Circus',    letter: 'E' },
  { id: '4',  word: 'Ephemeral',   definition: 'Lasting for a very short time; transitory.',                                    book: 'The Night Circus',    letter: 'E' },
  { id: '5',  word: 'Lambent',     definition: 'Softly bright or radiant; flickering gently over a surface.',                   book: 'Rebecca',             letter: 'L' },
  { id: '6',  word: 'Mellifluous', definition: 'Sweet or musical; pleasant to hear.',                                           book: 'Pride and Prejudice', letter: 'M' },
  { id: '7',  word: 'Petrichor',   definition: 'The pleasant, earthy smell after rain on dry earth.',                           book: 'The Secret Garden',   letter: 'P' },
  { id: '8',  word: 'Susurrus',    definition: 'A whispering or murmuring sound.',                                              book: 'The Secret Garden',   letter: 'S' },
  { id: '9',  word: 'Tenebrous',   definition: 'Dark; shadowy or obscure.',                                                     book: 'Rebecca',             letter: 'T' },
  { id: '10', word: 'Vespertine',  definition: 'Relating to, occurring in, or active during the evening.',                      book: 'The Night Circus',    letter: 'V' },
];
