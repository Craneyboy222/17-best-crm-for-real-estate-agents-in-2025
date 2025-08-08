import { getUserById } from '../../src/services/user';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  it('should retrieve user by ID', async () => {
    const user = await getUserById(mockUser.id);
    expect(user).toEqual(mockUser);
  });

  it('should return null for non-existing user ID', async () => {
    const user = await getUserById(999);
    expect(user).toBeNull();
  });
});