import { browser } from '@wdio/globals';
import { Before, After } from '@wdio/cucumber-framework';

const APP_PACKAGE = 'com.webkul.bagisto.mobikul';

Before(async () => {
    console.log('🚀 Starting Scenario');

    await browser.terminateApp(APP_PACKAGE);
    await browser.activateApp(APP_PACKAGE);
});

After(async () => {
    console.log('✅ Scenario Completed');
});