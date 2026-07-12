import BasePage from "./BasePage";
import { $, browser, expect } from '@wdio/globals';

class HomePage extends BasePage {
    get btnHome(){
        return $('~Home');
    }

    get btnCategories(){
        return $('~Categories');
    }

    get btnCart(){
        return $('~Cart');
    }

    get btnAccount(){
        return $('~Account');
    }

    async openCategories(){
        await this.btnCategories.waitForDisplayed();
        await this.btnCategories.click();
    }

    async openCart(){
        await this.click(this.btnCart);
    }  

    async openHome(){
        await this.click(this.btnHome);
    }

}

export default new HomePage();