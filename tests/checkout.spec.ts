import{test,expect} from '@playwright/test';
import{LoginPage} from './pages/LoginPage';

test('User can complete a purchase', async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');

    await page.getByRole('button', {name:'Add to Cart'}).first().click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('First Name').fill('Marky');
    await page.getByPlaceholder('Last Name').fill('Momo');
    await page.getByPlaceholder('Zip/Postal Code').fill('1234');
    await page.getByRole('button',{name:'Continue'}).click();
    await expect(page).toHaveURL(/checkout-step-two/);
    await page.getByRole('button',{name:'Finish'}).click();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await expect(page).toHaveURL(/checkout-complete/);
});

