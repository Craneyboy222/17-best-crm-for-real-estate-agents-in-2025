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