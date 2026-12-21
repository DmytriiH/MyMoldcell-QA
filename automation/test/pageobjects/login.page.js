const { $ } = require('@wdio/globals');

class LoginPage {

    get phoneInput() {
        return $('android=new UiSelector().resourceId("login_input")');
    }

    get passwordInput() {
        return $('android=new UiSelector().resourceId("password_input")');
    }

    get loginButton() {
        return $('android=new UiSelector().resourceId("login_button")');
    }

    get phoneInputErrorMessage() {
        return $('android=new UiSelector().resourceId("login_input_error_message")');
    }

    get errorMessage() {
        return $('android=new UiSelector().resourceId("password_input_error_message")');
    }

    async enterPhone(phone) {
        await this.phoneInput.setValue(phone);
    }

    async enterPassword(password) {
        await this.passwordInput.setValue(password);
    }

    async tapLogin() {
        await this.loginButton.click();
    }

    async isPhoneInputErrorDisplayed() {
        return await this.phoneInputErrorMessage.isDisplayed();
    }

    async isErrorDisplayed() {
        return await this.errorMessage.isDisplayed();
    }
    
    get invalidCredentialsPopup() {
        return $('id:android:id/message');
    }
}

module.exports = new LoginPage();