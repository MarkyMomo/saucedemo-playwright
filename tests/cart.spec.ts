import {test,expect} from '@playwright/test'
import {LoginPage} from './pages/LoginPage'

test('Add item to cart',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');

    await page.getByRole('button', {name:'Add to cart'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('Remove item from cart',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');

    await page.getByRole('button', {name:'Add to cart'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button',{name:'Remove'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();
});

test('Check Item in the Cart',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');

    await page.getByRole('button',{name:'Add to Cart'}).first().click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});