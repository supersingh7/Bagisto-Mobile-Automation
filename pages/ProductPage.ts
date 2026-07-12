import BasePage from "./BasePage";

class ProductPage extends BasePage {

    productTitle(productName: string) {
        return $(`//*[@content-desc="${productName}"]`);
    }

    get productPrice() {
        return $('//*[contains(@content-desc,"$")]');
    }

    get inStockLabel() {
        return $('//*[@content-desc="In Stock"]');
    }

    get addToCartButton() {
        return $('//*[@content-desc="Add to Cart"]');
    }

    get sizeS() {
    return $('//*[@content-desc="S"]');
    }

    get sizeM() {
        return $('//*[@content-desc="M"]');
    }

    get redColor() {
    return $('(//android.view.View)[8]');
    }

    get cartIcon() {
    return $('android=new UiSelector().descriptionContains("1")');
    }

    get blackColor() {
        return $('(//android.view.View)[9]');
    }

    get blueColor() {
        return $('(//android.view.View)[10]');
    }

    get addToCartToast() {
    return $('//*[@content-desc="Product added to cart successfully"]');
    }   


    async verifyProductDisplayed(productName: string) {

        await this.productTitle(productName).waitForDisplayed({
            timeout: 10000
        });

        await this.productPrice.waitForDisplayed();

        await this.inStockLabel.waitForDisplayed();
    }

    async openCart() {
    await this.click(this.cartIcon);
}

    async selectSize(size: string) {

        console.log(">>> selectSize called with:", size);

        switch (size.toUpperCase()) {

            case "S":
                await this.scrollToElement(this.sizeS);
                await this.click(this.sizeS);
                break;

            case "M":
                await this.scrollToElement(this.sizeM);
                await this.click(this.sizeM);
                break;

            default:
                throw new Error(`Size ${size} is not supported`);
        }
    }

    async selectColor(color: string) {

        switch(color.toLowerCase()) {

            case "red":
                await this.click(this.redColor);
                break;

            case "black":
                await this.click(this.blackColor);
                break;

            case "blue":
                await this.click(this.blueColor);
                break;
        }
    }

    async addToCart() {
        await this.scrollToElement(this.addToCartButton);
        await this.click(this.addToCartButton);
    }

    async verifyProductAddedToCart() {

    await this.addToCartToast.waitForDisplayed({
        timeout:5000
    });

    await expect(this.addToCartToast).toBeDisplayed();
    }

}

export default new ProductPage();