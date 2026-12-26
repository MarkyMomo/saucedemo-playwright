import {test,expect} from '@playwright/test'

test('Add item to cart',async({page})=>{
    await page.goto('https://saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    await page.getByRole('button', {name:'Add to cart'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('Remove item from cart',async({page})=>{
    await page.goto('https://saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    await page.getByRole('button', {name:'Add to cart'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    await page.getByRole('button',{name:'Remove'}).first().click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();
});

test('Check Item in the Cart',async({page})=>{
    await page.goto('https://saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    await page.getByRole('button',{name:'Add to Cart'}).first().click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});