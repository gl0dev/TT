
export interface User {
  username: string;
  email: string;
  avatar: string;
  password?: string; // Only stored in "database" (localStorage)
}

export interface AuditionSubmission {
  id: string;
  timestamp: number;
  applicantEmail: string;
  applicantUsername: string;
  name: string;
  handle: string;
  reason: string;
  personality: string;
  characterImage?: string; // base64
}

export enum Page {
  Home = 'home',
  Audition = 'audition',
  Info = 'info',
  Rules = 'rules',
  Results = 'results',
  Dashboard = 'dashboard',
  Auth = 'auth'
}