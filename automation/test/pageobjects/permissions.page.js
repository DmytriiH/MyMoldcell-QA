const { $ } = require('@wdio/globals');

class PermissionsPage {
    get allowButton() {
        return $('id:com.android.permissioncontroller:id/permission_allow_button');
    }

    get denyButton() {
        return $('id:com.android.permissioncontroller:id/permission_deny_button');
    }
    async isDialogDisplayed() {
        return await this.allowButton.isDisplayed();
    }

    async allowNotifications() {
        await this.allowButton.click();
    }

    async denyNotifications() {
        await this.denyButton.click();
    }
}

module.exports = new PermissionsPage();