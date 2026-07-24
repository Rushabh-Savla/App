export type UserRole = 'Staff' | 'Student';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
}

export interface CampusNotice {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  timestamp: number; // Unix timestamp in ms
}

export interface UserSession {
  email: string;
  role: UserRole;
}

export type CurrentScreen = 'register' | 'login' | 'welcome' | 'notice';
