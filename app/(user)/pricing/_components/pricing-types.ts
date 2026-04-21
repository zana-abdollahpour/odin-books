export interface Session {
  user: {
    id: string;
    email: string;
    fullName: string;
    subscriptionTier: string;
    subscriptionStatus: string;
  };
}

export interface User {
  fullName: string;
  subscriptionTier: string;
  subscriptionStatus: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  type: string;
  description: string;
  features: string[];
  limitations?: string[];
  buttonText: string;
  popular: boolean;
  disabled: boolean;
  savings?: string;
  pricePerMonth?: string;
}
