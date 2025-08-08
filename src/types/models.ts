export type User = {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
};

export type Lead = {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Contact = {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Opportunity = {
  id: number;
  userId: number;
  leadId: number;
  stage: string;
  value: number;
  closeDate: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type Task = {
  id: number;
  userId: number;
  title: string;
  description: string;
  dueDate: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
};