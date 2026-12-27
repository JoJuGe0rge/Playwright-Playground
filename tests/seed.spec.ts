import { test, expect } from '../fixtures';

test.describe('Seed', () => {
  test('logged in on the inventory page', async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL('/inventory.html');
  });
});
