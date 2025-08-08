/* TypeScript types */

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

export interface Lead {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Contact {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Opportunity {
  id: number;
  userId: number;
  leadId: number;
  stage: string;
  value: number;
  closeDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string;
  dueDate: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}