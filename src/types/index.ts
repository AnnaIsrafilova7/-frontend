export type Role = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  image: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  image: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
