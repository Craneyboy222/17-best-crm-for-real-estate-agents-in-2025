/* User seed data */

import { PrismaClient } from '@prisma/client';

const seedUsers = async (prisma: PrismaClient) => {
  await prisma.user.createMany({
    data: [
      { name: 'Alice Johnson', email: 'alice@example.com', password_hash: 'hashed_password_1' },
      { name: 'Bob Smith', email: 'bob@example.com', password_hash: 'hashed_password_2' }
    ],
    skipDuplicates: true
  });
};

export default seedUsers;