import {test, expect} from  '@playwright/test';

test('Login page loads', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByPlaceholder('Username')).toBeVisible();
});

test('Valid User can login', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page).toHaveURL(/inventory/);
});

test('Wrong Password',async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('abc123');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Epic sadface')).toBeVisible();
});

test('Locked User',async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
});