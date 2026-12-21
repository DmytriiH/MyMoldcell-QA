const { $ } = require('@wdio/globals');

class LanguagePage {
    // Language options
    get romanianOption() {
        return $('android=new UiSelector().text("Română")');
    }

    get russianOption() {
        return $('android=new UiSelector().text("Русский")');
    }

    get englishOption() {
        return $('android=new UiSelector().text("English")');
    }

    // Continue buttons
    get continueButton() {
        return $('android=new UiSelector().textMatches("Continue|Continuă|Продолжить")');
    }

    get englishContinueButton() {
        return $('android=new UiSelector().text("Continue")');
    }

    get romanianContinueButton() {
        return $('android=new UiSelector().text("Continuă")');
    }

    get russianContinueButton() {
        return $('android=new UiSelector().text("Продолжить")');
    }

    // Language prompts
    get screenTitle() {
        return $('android=new UiSelector().textContains("Choose your language.")');
    }

    get englishPrompt() {
        return $('android=new UiSelector().textContains("Choose your language.")');
    }

    get russianPrompt() {
        return $('android=new UiSelector().textContains("Выберите язык")');
    }

    get romanianPrompt() {
        return $('android=new UiSelector().textContains("Selectează limba")');
    }

    // Language selection
    async selectRomanian() {
        await this.romanianOption.click();
    }

    async selectRussian() {
        await this.russianOption.click();
    }

    async selectEnglish() {
        await this.englishOption.click();
    }

    async selectLanguage(language) {
        switch (language) {
            case 'en':
                await this.selectEnglish();
                break;
            case 'ru':
                await this.selectRussian();
                break;
            case 'ro':
                await this.selectRomanian();
                break;
            default:
                throw new Error(`Unsupported language: ${language}`);
        }
    }

    async tapContinue() {
        await this.continueButton.click();
    }

    async isDisplayed() {
        return await this.screenTitle.isDisplayed();
    }
}

module.exports = new LanguagePage();