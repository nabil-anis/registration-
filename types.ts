// FIX: Define and export types used throughout the application to resolve module errors.
export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export interface UserData {
  name: string;
  email: string;
  phone: string;
  program: string;
  photoUrl: string;
  studentId: string;
  cnic: string;
  address: string;
}