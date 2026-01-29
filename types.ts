
export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceRange: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}
