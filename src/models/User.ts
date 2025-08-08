import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = async (name: string, email: string, passwordHash: string) => {
  return prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
    },
  });
};

export const updateUser = async (id: number, data: any) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: number) => {
  return prisma.user.delete({
    where: { id },
  });
};