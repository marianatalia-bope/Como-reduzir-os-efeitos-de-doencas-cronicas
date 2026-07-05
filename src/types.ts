export interface Testimonial {
  id: string;
  name: string;
  age: number;
  location: string;
  condition: string;
  text: string;
  avatarUrl: string;
  results: string[];
}

export interface ModuleItem {
  id: string;
  title: string;
  description: string;
  type: 'ebook' | 'video' | 'checklist' | 'planner';
  durationOrPages: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BonusItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  originalPrice: number;
  iconName: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
