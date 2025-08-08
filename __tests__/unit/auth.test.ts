import { authenticateUser } from '../../src/services/auth';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  it('should authenticate user with valid credentials', async () => {
    const result = await authenticateUser(mockUser.email, 'validPassword');
    expect(result).toBeTruthy();
  });

  it('should reject authentication with invalid credentials', async () => {
    const result = await authenticateUser(mockUser.email, 'invalidPassword');
    expect(result).toBeFalsy();
  });
});