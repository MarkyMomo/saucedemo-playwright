import {Page,Locator} from '@playwright/test'

export class inventoryPage{
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(private page:Page){
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link]');
    }

    async addFirstItem(){
        await this.page.getByRole('button',{name:'Add to Cart'}).first().click();
    }

    async openCart(){
        await this.cartLink.click();
    }
}
