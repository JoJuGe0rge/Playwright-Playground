import { expect } from '@playwright/test';
import { test} from '../fixtures';
import InventoryPage from '../pages/inventorypage';
import products from '../test_data/products.json' with { type: 'json' };


test('add product to cart', async ({ authenticatedPage }) => {
  const inventoryPage = new InventoryPage(authenticatedPage);
  await inventoryPage.addToCart(products.backpack);
  expect(await inventoryPage.getCartCount()).toBe('1');
  await inventoryPage.dragtoCart(products.backpack);
});

test('sort products by name', async ({ authenticatedPage }) => {
  const inventoryPage = new InventoryPage(authenticatedPage);
  await inventoryPage.sortProductsBy('Price (low to high)');
  const firstProductPrice = await inventoryPage.getNthProductPrice(0);
  console.log('First product price:', firstProductPrice);
  const secondProductPrice = await inventoryPage.getNthProductPrice(1);
  console.log('Second product price:', secondProductPrice);
  await expect(firstProductPrice).toBeLessThan(secondProductPrice);
});


test('javascript popup test', async ({ page }) => {
  page.on('dialog', async(dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });
});


test('new tab opened test', async ({ authenticatedPage }) => {
  const [newPage] = await Promise.all([
    authenticatedPage.waitForEvent('popup'),
    authenticatedPage.getByRole('link', { name: 'X' }).click()
  ]);
  console.log(newPage.url());
  await newPage.waitForLoadState();
});