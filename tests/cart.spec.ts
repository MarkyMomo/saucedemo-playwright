import {test,expect} from '@playwright/test'
import {LoginPage} from './pages/LoginPage'
import {inventoryPage} from './pages/InventoryPage'
import {CartPage} from './pages/CartPage'

test.beforeEach(async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','secret_sauce');
})

test('Add item to cart',async({page})=>{
    const inventory = new inventoryPage(page);
    await inventory.addFirstItem();
    await expect(inventory.cartBadge).toHaveText('1');
});

test('Remove item from cart',async({page})=>{
    const inventory = new inventoryPage(page);
    const cartPage = new CartPage(page);
    await inventory.addFirstItem();
    await cartPage.removeFirstItem();
    await expect(inventory.cartBadge).toBeHidden();
});

test('Check Item in the Cart',async({page})=>{
    const inventory = new inventoryPage(page);
    const cartPage = new CartPage(page);
    
    await inventory.addFirstItem();
    await cartPage.openCart();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});