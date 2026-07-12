import { ChainablePromiseElement } from "webdriverio";   
import { TIMEOUTS, PATHS } from "../utils/Constants";

export default class BasePage {
    protected readonly DEFAULT_TIMEOUT = 10000;

    async type(
        element: ChainablePromiseElement,text: string) {   
        await element.waitForDisplayed({ timeout: TIMEOUTS.MEDIUM });
        await element.setValue(text);
    }   

    async getText(element: ChainablePromiseElement) {
        await element.waitForDisplayed({ timeout: TIMEOUTS.MEDIUM });
        return await element.getText();
    }

    async click(element: ChainablePromiseElement) {
        await element.waitForDisplayed({ timeout: TIMEOUTS.MEDIUM });
        await element.click();
    }

    async scrollToElement(element: ChainablePromiseElement) {
        await element.scrollIntoView();
        await element.waitForDisplayed({ timeout: TIMEOUTS.MEDIUM });
    }
}
