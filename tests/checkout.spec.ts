import{test,expect} from '@playwright/test';
import{LoginPage} from './pages/LoginPage';

test('User can complete a purchase', async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');

    await page.getByRole('button', {name:'Add to Cart'}).first().click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button',{name:'Checkout'}).click();

    await expect(page).toHaveURL(/checkout-step-one/);
    const firstname = page.getByPlaceholder('First Name');
    const lastname = page.getByPlaceholder('Last Name');
    const zip = page.getByPlaceholder('Zip/Postal Code')

    await firstname.fill('Marky');
    await lastname.fill('Momo');
    await zip.fill('1234');
    
    await expect(firstname).toHaveValue('Marky');
    await expect(lastname).toHaveValue('Momo');
    await expect(zip).toHaveValue('1234');
    await page.getByRole('button',{name:'Continue'}).click();

    await expect(page).toHaveURL(/checkout-step-two/);
    await page.getByRole('button',{name:'Finish'}).click();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await expect(page).toHaveURL(/checkout-complete/);
});

