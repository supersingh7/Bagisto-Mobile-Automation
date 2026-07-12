import BasePage from "../pages/BasePage";
import { $, browser, expect } from '@wdio/globals';

class CategoriesPage extends BasePage {

    get fashionCategory() {
        return $('~Fashion');
    }

    get  electronicsCategory() {
        return $('~Electronics');
    }  

    get furnitureCategory() {
        return $('~Furniture');
    }

    get fashionTitle() {
        return $('~Fashion');
    }
    
    get furnitureTitle() {
        return $('~Furniture');
    }

    get productsSection() {
    return $('~Products');
    }

    async openFashion(){
        await this.click(this.fashionCategory);
    }

    async openFurniture(){
        await this.click(this.furnitureCategory);
    }

    async verifyFashionPageDisplayed(){
        await expect(this.fashionTitle).toBeDisplayed();
    }

    async verifyFurniturePageDisplayed(){
        await expect(this.furnitureTitle).toBeDisplayed();
    }

    async verifyProductsSectionDisplayed() {
    await this.productsSection.waitForDisplayed({
        timeout: 10000,
        timeoutMsg: "'Products' section is not displayed."
    });

    await expect(this.productsSection).toBeDisplayed();
    }

}

export default new CategoriesPage();