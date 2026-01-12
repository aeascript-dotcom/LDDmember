import { Article, ArtistVote, MerchItem, Ticket, User } from "../types";

// Dummy Data

const DUMMY_USER: User = {
  id: 'u1',
  name: 'Fan Boy',
  email: 'fan@leaydodee.com',
  country: 'Thailand',
  points: 1250,
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  specialInterests: ['K-Pop', 'Survival Shows'],
};

const DUMMY_ARTICLES: Article[] = [
  {
    id: 'a1',
    title: 'New Series "The Hidden Chord" Announced!',
    summary: 'LeayDoDee Studio reveals its next big project featuring top talents.',
    content: '<p>LeayDoDee Studio is proud to announce "The Hidden Chord", a mystery musical series...</p>',
    imageUrl: 'https://picsum.photos/id/1018/800/600',
    category: 'Series',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    isExclusive: false,
  },
  {
    id: 'a2',
    title: 'Exclusive: Behind the Scenes of "Starlight"',
    summary: 'Members only look at the making of our hit show.',
    content: '<p>Here is strictly confidential footage from the set of Starlight...</p>',
    imageUrl: 'https://picsum.photos/id/1015/800/600',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDd5bnZ4b3M2bnZ4b3M2bnZ4b3M2bnZ4b3M2bnZ4b3M2bnZ4b3M/xT9IgzoKnwFNmISR8I/giphy.gif', // Placeholder GIF
    category: 'Member Exclusive',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    isExclusive: true,
  },
  {
    id: 'a3',
    title: 'Fan Meet 2024: Tickets on Sale Soon',
    summary: 'Get ready for the biggest event of the year.',
    content: '<p>Mark your calendars! The 2024 Fan Meet is happening on...</p>',
    imageUrl: 'https://picsum.photos/id/1025/800/600',
    category: 'Events',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    isExclusive: false,
  },
];

const DUMMY_TICKETS: Ticket[] = [
  {
    id: 't1',
    eventName: 'LeayDoDee Fan Fest 2023',
    date: '2023-12-15',
    venue: 'Thunder Dome',
    seat: 'Zone A, Row C, Seat 12',
    qrCodeData: 'ticket_secure_hash_12345',
  },
];

const DUMMY_MERCH: MerchItem[] = [
  {
    id: 'm1',
    name: 'Limited Edition Hoodie',
    imageUrl: 'https://picsum.photos/id/1060/200/200',
    purchaseDate: '2023-11-20',
  },
  {
    id: 'm2',
    name: 'Lightstick V1',
    imageUrl: 'https://picsum.photos/id/1070/200/200',
    purchaseDate: '2023-10-05',
  },
];

const DUMMY_VOTES: ArtistVote[] = [
  { artistName: 'Lisa (Blackpink)', votes: 1500 },
  { artistName: 'Jeff Satur', votes: 1200 },
  { artistName: 'Nont Tanont', votes: 980 },
];

// Services

export const api = {
  login: async (): Promise<User> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return DUMMY_USER;
  },

  getArticles: async (): Promise<Article[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return DUMMY_ARTICLES;
  },

  getTickets: async (): Promise<Ticket[]> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return DUMMY_TICKETS;
  },

  getMerch: async (): Promise<MerchItem[]> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return DUMMY_MERCH;
  },

  getArtistVotes: async (): Promise<ArtistVote[]> => {
     await new Promise((resolve) => setTimeout(resolve, 500));
     return DUMMY_VOTES;
  },

  submitArtistRequest: async (artistName: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(`Submitted request for: ${artistName}`);
    return true;
  }
};
