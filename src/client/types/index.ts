export interface User {
  id: number;
  username: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export interface Anime {
  id: number;
  title: {
    romaji: string;
    english: string | null;
    native: string | null;
  };
  coverImage: {
    large: string;
    medium: string;
  };
  description: string | null;
  episodes: number | null;
  season: string;
  seasonYear: number;
  averageScore: number | null;
  genres: string[];
}

export interface SeasonData {
  season: string;
  year: number;
  anime: Anime[];
}

export interface FilterOptions {
  show18Plus: boolean;
  hideSequels: boolean;
  hideInList: boolean;
}
