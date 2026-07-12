console.log("***** PURCHASE STEPS LOADED *****");

import HomePage from '../../pages/HomePage';
import CategoriesPage from '../../pages/CategoriesPage';
import SearchPage from '../../pages/SearchPage';
import ProductPage from '../../pages/ProductPage';
import CartPage from '../../pages/CartPage';
import { Given, When, Then } from '@wdio/cucumber-framework';

Given('I launch the application', async () => {
    // App launches automatically through Appium
});

When('I open Categories', async () => {
    await HomePage.openCategories();
});

When('I select Fashion', async () => {
    await CategoriesPage.openFashion();
});

When('I select Furniture', async () => {
    await CategoriesPage.openFurniture();
});

Then('Furniture products should be displayed', async () => {
    // await CategoriesPage.verifyFurniturePageDisplayed(); 
     await CategoriesPage.verifyProductsSectionDisplayed();   
});

Then('Fashion products should be displayed', async () => {
    await CategoriesPage.verifyFashionPageDisplayed();
});

When('I search for {string}', async (productName: string) => {
    await SearchPage.searchProduct(productName);
});

Then('search results should contain {string}', async (productName: string) => {
    await SearchPage.verifySearchResults(productName);
});

When('I open product {string}', async (productName: string) => {
    await SearchPage.openProduct(productName);
});

Then('Product {string} details should be displayed', async (productName: string) => {
    await ProductPage.verifyProductDisplayed(productName);
});

When('I select color {string}', async (color: string) => {
    await ProductPage.selectColor(color);
});

When('I select size {string}', async (size: string) => {
    // console.log("ProductPage methods:");
    // console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(ProductPage)));    
    await ProductPage.selectSize(size);
});

When('I add the product to the cart', async () => {
    await ProductPage.addToCart();
        await browser.pause(3000);

});

When("I open the Cart", async () => {
    await ProductPage.openCart();
});

Then(
    "the product {string} should be displayed in the Cart",
    async (productName: string) => {
        await CartPage.verifyProductDisplayed(productName);
    }
);
