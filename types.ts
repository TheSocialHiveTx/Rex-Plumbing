
export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BusinessData {
  name: string;
  category: string;
  location: string;
  phone: string;
  address: string;
  rating: number;
  services: string[];
  offer: string;
}
