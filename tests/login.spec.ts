import {test, expect} from  '@playwright/test';
import {LoginPage} from './pages/LoginPage';

test('Login page loads', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByPlaceholder('Username')).toBeVisible();
});

test('Valid User can login', async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('Wrong Password',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','abc123');
    await expect(page.getByText('Epic sadface')).toBeVisible();
});

test('Locked User',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('locked_out_user','secret_sauce');
    await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
});