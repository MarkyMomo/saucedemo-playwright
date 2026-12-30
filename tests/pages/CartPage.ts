import {Page,Locator} from '@playwright/test'

export class CartPage{
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(private page:Page){
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async openCart(){
        await this.cartLink.click();
    }

    async removeFirstItem(){
        await this.page.getByRole('button',{name:'Remove'}).first().click();
    }

}
