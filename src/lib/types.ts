export type Product = {
  id: string;
  name: string;
  price: number;
  suggestedPrice?: number;
  category: string;
  imageUrl: string;
  imageHint: string;
  inventory: number;
  forecast?: number;
};

export type Review = {
  id: string;
  author: string;
  avatarUrl: string;
  avatarHint: string;
  productName: string;
  text: string;
  rating: number;
  sentiment?: 'positive' | 'negative' | 'neutral';
  date: string;
};
