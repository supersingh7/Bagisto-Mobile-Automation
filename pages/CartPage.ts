import BasePage from "./BasePage";
import { $, expect } from "@wdio/globals";

class CartPage extends BasePage {

    product(productName: string) {
        return $(`~${productName}`);
    }

    async verifyProductDisplayed(productName: string) {

        await this.product(productName).waitForDisplayed({
            timeout: 10000,
            timeoutMsg: `${productName} was not found in Cart`
        });

        await expect(this.product(productName)).toBeDisplayed();
    }

}

export default new CartPage();