class PermissionsPage {

    get btnAllow() {
        return $('id=com.android.permissioncontroller:id/permission_allow_button');
    }

    get btnDontAllow() {
        return $('id=com.android.permissioncontroller:id/permission_deny_button');
    }

async allowNotificationsIfDisplayed() {

    if (await this.btnAllow
        .waitForDisplayed({ timeout: 5000})
        .catch(() => false)) {
        await this.btnAllow.click();
    }

}

    async denyNotificationsIfDisplayed() {

        if (await this.btnDontAllow.isExisting()) {
            await this.btnDontAllow.click();
        }
    }

    
}

export default new PermissionsPage();