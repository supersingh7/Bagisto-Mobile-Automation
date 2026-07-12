import BasePage from "./BasePage";

class SearchPage extends BasePage {

    // Locators
    get searchIcon() {
        return $('//android.widget.EditText');
    }

    get searchBar() {
        return $('//*[@content-desc="Fashion"]');
    }
    
    get resultCount() {
        return $('//*[contains(@content-desc,"results found")]');
    }

    product(productName: string) {
        return $(`//*[contains(@content-desc,"${productName}")]`);
    }


    get searchTextBox() {
        return $('//android.widget.EditText');
    }  

    // Methods

    async searchProduct(productName: string) {

    // Tap search bar
    await this.click(this.searchBar);

    // Wait for textbox
    await this.searchTextBox.waitForDisplayed({
        timeout: 10000
    });

    // Clear existing text ("Fashion")
    await this.searchTextBox.clearValue();

    // Type product
    await this.searchTextBox.setValue(productName);

    // Hide keyboard (optional)
    try {
        await driver.hideKeyboard();
    } catch (e) {
        // Ignore if keyboard cannot be hidden
    }
}

async verifySearchResults(productName: string) {

    await this.resultCount.waitForDisplayed({
        timeout: 10000
    });

    await this.product(productName).waitForDisplayed({
        timeout: 10000
    });

    await expect(this.product(productName)).toBeDisplayed();
}

    async openProduct(productName: string) {
        await this.click(this.product(productName));
    }

}

export default new SearchPage();