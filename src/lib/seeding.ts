import { seedDatabase } from '../utils/seeding';

export const runInitialSeeding = async () => {
  const usersSql = `INSERT INTO users (name, email, password_hash) VALUES
    ('John Doe', 'john@example.com', 'hashed_password'),
    ('Jane Smith', 'jane@example.com', 'hashed_password');`;

  const leadsSql = `INSERT INTO leads (user_id, name, email, phone, status, created_at, updated_at) VALUES
    (1, 'Lead One', 'leadone@example.com', '1234567890', 'New', NOW(), NOW()),
    (2, 'Lead Two', 'leadtwo@example.com', '0987654321', 'In Progress', NOW(), NOW());`;

  try {
    await seedDatabase(usersSql);
    await seedDatabase(leadsSql);
    console.log('Initial seeding completed');
  } catch (err) {
    console.error('Initial seeding failed:', err);
  }
};