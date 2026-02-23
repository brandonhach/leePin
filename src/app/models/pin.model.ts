export interface Badge {
  type: 'trade' | 'verified' | 'hot' | 'trusted' | 'new-seller';
  label: string;
  icon?: string;
}

export interface Pin {
  id: string;
  title: string;
  category: 'Disney' | 'Universal' | 'Trading';
  condition: 'Mint' | 'Near Mint' | 'Excellent' | 'Good';
  seller: string;
  price: number;
  imageUrl: string;
  badges: Badge[];
  isSaved?: boolean;
}
