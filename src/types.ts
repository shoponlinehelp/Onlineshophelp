export type Language = 'hi' | 'en';

export interface MenuItem {
  id: string;
  nameHi: string;
  nameEn: string;
  price: string; // e.g. "₹300/kg" or "₹60" or "Half ₹30 / Full ₹60" or "Reg ₹120 / Med ₹240"
  category: string;
  subCategory?: string;
  isOffer?: boolean;
  offerNoteHi?: string;
  offerNoteEn?: string;
  badgeHi?: string;
  badgeEn?: string;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  titleHi: string;
  titleEn: string;
  iconName: string;
  descriptionHi?: string;
  descriptionEn?: string;
  items: MenuItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  textHi: string;
  textEn: string;
  options?: {
    labelHi: string;
    labelEn: string;
    value: string;
    actionType?: 'text' | 'link' | 'menu';
    linkUrl?: string;
  }[];
  showContactButtons?: boolean;
}
