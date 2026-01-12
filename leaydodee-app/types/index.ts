export type User = {
  id: string;
  name: string;
  email: string;
  country?: string;
  gender?: string;
  birthYear?: string;
  specialInterests?: string[];
  points: number;
  avatarUrl?: string;
};

export type Article = {
  id: string;
  title: string;
  summary: string;
  content: string; // HTML or Markdown
  imageUrl: string;
  videoUrl?: string; // For modal
  category: 'Events' | 'Series' | 'Member Exclusive' | 'News';
  timestamp: string; // ISO date
  isExclusive: boolean;
};

export type Ticket = {
  id: string;
  eventName: string;
  date: string;
  venue: string;
  seat: string;
  qrCodeData: string;
};

export type MerchItem = {
  id: string;
  name: string;
  imageUrl: string;
  purchaseDate: string;
};

export type ArtistVote = {
  artistName: string;
  votes: number;
};
