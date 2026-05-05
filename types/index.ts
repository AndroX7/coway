export interface Product {
  id: string;
  name: string;
  category: "air-purifier" | "water-purifier" | "bidet" | "mattress";
  tagline: string;
  description: string;
  features: string[];
  badge?: string;
  popular?: boolean;
  imageUrl: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  product: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}
