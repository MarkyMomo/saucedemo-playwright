import {test, expect} from  '@playwright/test';
import {LoginPage} from './pages/LoginPage';

let loginPage:LoginPage;
test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goto();
})

test('Login page loads', async({page})=>{
    await expect(page.getByPlaceholder('Username')).toBeVisible();
});

test('Valid User can login', async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('Wrong Password',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.login('standard_user','abc123');
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    await expect(page).not.toHaveURL(/inventory/);
});

test('Locked User',async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.login('locked_out_user','secret_sauce');
    await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
});