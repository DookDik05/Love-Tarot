export interface TarotCard {
  id: string;
  name: string;
  nameEn: string;
  meaning: string;
  advice: string;
  relationshipLevel: number; // 0-100
  image: string;
  auraColor: string;
}

export interface Reading {
  id: string;
  nickname: string;
  birthday?: string;
  cards: TarotCard[];
  prediction: {
    past: string;
    present: string;
    future: string;
    score: number;
    quote: string;
  };
  createdAt: string;
  device_info?: string;
  ip_address?: string;
}

export interface UserStats {
  totalUsers: number;
  usersToday: number;
  frequentCards: { name: string; count: number }[];
}
