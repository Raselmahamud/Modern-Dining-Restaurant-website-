export enum Category {
  STARTER = 'Starters',
  MAIN = 'Main Course',
  DESSERT = 'Dessert',
  DRINKS = 'Beverages'
}

export interface SizeOption {
  name: string;
  price: number; // Extra cost added to base price
}

export interface AddonOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  spicyLevel?: number; // Visual indicator 0-3
  
  // Customization Options
  sizes?: SizeOption[];
  addons?: AddonOption[];
  customizableSpiceLevel?: boolean; // If true, user can select spice level
}

export interface CartItem extends MenuItem {
  cartId: string; // Unique ID composed of item ID + options
  quantity: number;
  
  // Selected Options
  selectedSize?: SizeOption;
  selectedAddons: AddonOption[];
  selectedSpiceLevel?: string; // "Mild", "Medium", "Hot"
  
  finalPrice: number; // Price per unit including extras
}

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
