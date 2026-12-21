const { browser, expect } = require('@wdio/globals');
const fs = require('fs');
const path = require('path');

const LoginPage = require('../pageobjects/login.page');
const PermissionsPage = require('../pageobjects/permissions.page');
const LanguagePage = require('../pageobjects/language.page');

const APP_PACKAGE = 'md.moldcell.selfservice';

const REPORT_DIR = path.resolve(__dirname, '../../reports');
const SCREENSHOT_DIR = path.join(REPORT_DIR, 'screenshots');

const LANGUAGES = [
    {
        code: 'en',
        name: 'English',
        prompt: 'englishPrompt',
        button: 'englishContinueButton',
        expectedError: 'Invalid username or password.'
    },
    {
        code: 'ru',
        name: 'Russian',
        prompt: 'russianPrompt',
        button: 'russianContinueButton',
        expectedError: 'Неверное имя пользователя или пароль.',
        bugId: 'RU_BUG-002'
    },
    {
        code: 'ro',
        name: 'Romanian',
        prompt: 'romanianPrompt',
        button: 'romanianContinueButton',
        expectedError: 'Nume de utilizator sau parolă incorecte.'
    }
];

const RESULTS = [];

// ======================================================
// TEST RESULTS
// ======================================================

function addResult(language, check, status, details = '') {
    RESULTS.push({
        language: language.name,
        check,
        status,
        details
    });

    console.log(
        `[${status}] ${language.code.toUpperCase()} | ${check}` +
        (details ? ` | ${details}` : '')
    );
}

// ======================================================
// SCREEN DETECTION
// ======================================================

async function getCurrentScreen() {
    if (await PermissionsPage.allowButton.isExisting()) {
        return 'permission';
    }

    if (await LanguagePage.screenTitle.isExisting()) {
        return 'language';
    }

    if (await LoginPage.phoneInput.isExisting()) {
        return 'login';
    }

    return null;
}

async function waitForScreen(expectedScreens, timeout = 30000) {
    let currentScreen = null;

    await browser.waitUntil(async () => {
        currentScreen = await getCurrentScreen();

        return expectedScreens.includes(currentScreen);
    }, {
        timeout,
        interval: 500,
        timeoutMsg:
            `Expected screen: ${expectedScreens.join(', ')}. ` +
            `Current screen: ${currentScreen}`
    });

    return currentScreen;
}

// ======================================================
// APPLICATION RESET
// ======================================================

async function resetApplication() {
    console.log('[SETUP] Resetting application data');

    await browser.execute('mobile: clearApp', {
        appId: APP_PACKAGE
    });

    await browser.activateApp(APP_PACKAGE);
}

// ======================================================
// SAFE ELEMENT HELPERS
// ======================================================

async function getVisibleText(element, timeout = 1500) {
    try {
        await element.waitForDisplayed({ timeout });

        return (await element.getText()).trim();
    } catch {
        return '';
    }
}

async function isVisible(element) {
    try {
        return await element.isDisplayed();
    } catch {
        return false;
    }
}

// ======================================================
// BUG EVIDENCE
// ======================================================

async function saveBugEvidence(bugId, evidence, language) {
    fs.mkdirSync(SCREENSHOT_DIR, {
        recursive: true
    });

    fs.mkdirSync(REPORT_DIR, {
        recursive: true
    });

    const screenshotPath = path.join(
        SCREENSHOT_DIR,
        `${bugId}.png`
    );

    const reportPath = path.join(
        REPORT_DIR,
        `${bugId}.txt`
    );

    // Screenshot is captured before tapping Continue.
    await browser.saveScreenshot(screenshotPath);

    const report = [
        `Bug ID: ${bugId}`,
        'Title: Romanian text remains on language selection screen after selecting Russian',
        'Severity: Medium',
        'Priority: Medium',
        'Status: FAILED',
        '',
        'APPLICATION INFORMATION:',
        'Application: My Moldcell',
        `Package: ${APP_PACKAGE}`,
        `Selected language: ${language}`,
        'Screen: Language selection',
        '',
        'PRECONDITIONS:',
        '1. My Moldcell application is launched.',
        '2. Language selection screen is displayed.',
        '',
        'STEPS TO REPRODUCE:',
        '1. Open My Moldcell.',
        '2. Select "Русский" on the language selection screen.',
        '3. Observe the welcome text.',
        '4. Observe the Continue button.',
        '',
        'EXPECTED RESULT:',
        '1. Welcome text should be displayed in Russian.',
        '2. Continue button should be displayed as "Продолжить".',
        '',
        'ACTUAL RESULT:',
        'Welcome text remains in Romanian:',
        `"${evidence.actualPrompt || 'Not captured'}"`,
        '',
        'Continue button remains in Romanian:',
        `"${evidence.actualButton || 'Not captured'}"`,
        '',
        'ADDITIONAL INFORMATION:',
        'After tapping the Romanian Continue button,',
        'the Login screen is displayed in Russian.',
        '',
        'This indicates that the language selection is applied',
        'to the Login screen, but not correctly applied',
        'to the welcome text and Continue button.',
        '',
        'AUTOMATION:',
        'Test: Russian localization check',
        'Result: FAILED',
        '',
        'EVIDENCE:',
        `Screenshot: ${screenshotPath}`,
        `Timestamp: ${new Date().toISOString()}`
    ].join('\n');

    fs.writeFileSync(reportPath, report, 'utf8');

    console.log(`[BUG] ${bugId}`);
    console.log(`[BUG] Actual welcome: ${evidence.actualPrompt}`);
    console.log(`[BUG] Actual button: ${evidence.actualButton}`);
    console.log(`[BUG] Report: ${reportPath}`);
    console.log(`[BUG] Screenshot: ${screenshotPath}`);
}

// ======================================================
// LANGUAGE SELECTION AND LOCALIZATION
// ======================================================

async function startWithLanguage(language) {
    await resetApplication();

    let screen = await waitForScreen([
        'permission',
        'language',
        'login'
    ]);

    if (screen === 'permission') {
        await PermissionsPage.allowNotifications();

        screen = await waitForScreen([
            'language',
            'login'
        ]);
    }

    if (screen !== 'language') {
        throw new Error(
            'Language selection screen was not displayed after reset.'
        );
    }

    // Select requested language.
    await LanguagePage.selectLanguage(language.code);

    // Allow UI to finish updating after language selection.
    await browser.pause(700);

    const promptElement = LanguagePage[language.prompt];
    const buttonElement = LanguagePage[language.button];

    let actualPrompt = await getVisibleText(promptElement);
    let actualButton = await getVisibleText(buttonElement);

    const localizationProblems = [];

    if (!actualPrompt) {
        localizationProblems.push(
            'Expected welcome text in selected language is missing'
        );
    }

    if (!actualButton) {
        localizationProblems.push(
            'Expected Continue button in selected language is missing'
        );
    }

    let visibleContinueButton = buttonElement;

    // Russian localization defect:
    // capture the actual Romanian strings shown by the application.
    if (language.code === 'ru' && localizationProblems.length > 0) {
        const romanianPrompt =
            await getVisibleText(LanguagePage.romanianPrompt);

        const romanianButton =
            await getVisibleText(LanguagePage.romanianContinueButton);

        if (romanianPrompt) {
            actualPrompt = romanianPrompt;
        }

        if (romanianButton) {
            actualButton = romanianButton;
            visibleContinueButton =
                LanguagePage.romanianContinueButton;
        }

        console.log('[LOCALIZATION] Russian selected');
        console.log(`[ACTUAL] Welcome: ${actualPrompt || 'Not found'}`);
        console.log(`[ACTUAL] Continue: ${actualButton || 'Not found'}`);

        if (!romanianPrompt || !romanianButton) {
            localizationProblems.push(
                'Could not capture all Romanian fallback text'
            );
        }
    }

    console.log(
        `[LOCALIZATION] ${language.code.toUpperCase()}`
    );

    console.log(`[ACTUAL] Welcome: ${actualPrompt || 'Not found'}`);
    console.log(`[ACTUAL] Continue: ${actualButton || 'Not found'}`);

    // Record localization result only once.
    if (localizationProblems.length > 0) {
        const bugId = language.bugId ||
            `LOCALIZATION_${language.code.toUpperCase()}`;

        addResult(
            language,
            'Language localization',
            'FAIL',
            `${bugId}: ${localizationProblems.join('; ')}`
        );

        if (bugId === 'RU_BUG-002') {
            await saveBugEvidence(
                bugId,
                {
                    actualPrompt,
                    actualButton
                },
                language.name
            );
        }

    } else {
        addResult(
            language,
            'Language localization',
            'PASS'
        );
    }

    // Continue using the button actually visible on the screen.
    if (await isVisible(visibleContinueButton)) {
        await visibleContinueButton.click();
    } else if (await isVisible(LanguagePage.continueButton)) {
        await LanguagePage.continueButton.click();
    } else {
        throw new Error(
            'No visible Continue button found on language screen.'
        );
    }

    await waitForScreen(['login']);

    await LoginPage.phoneInput.waitForDisplayed({
        timeout: 20000
    });

    return localizationProblems;
}

// ======================================================
// LOGIN SCREEN
// ======================================================

async function testLoginScreen(language) {
    await expect(LoginPage.phoneInput).toBeDisplayed();
    await expect(LoginPage.passwordInput).toBeDisplayed();
    await expect(LoginPage.loginButton).toBeDisplayed();

    addResult(
        language,
        'Login screen',
        'PASS'
    );
}

// ======================================================
// EMPTY FIELDS VALIDATION
// ======================================================

async function testEmptyFields(language) {
    await LoginPage.phoneInput.clearValue();
    await LoginPage.passwordInput.clearValue();

    await LoginPage.phoneInput.click();
    await LoginPage.passwordInput.click();

    await LoginPage.tapLogin();

    await expect(
        LoginPage.phoneInputErrorMessage
    ).toBeDisplayed();

    addResult(
        language,
        'Empty fields validation',
        'PASS'
    );
}

// ======================================================
// INVALID CREDENTIALS
// ======================================================

async function testInvalidCredentials(language) {
    // Dummy test credentials, not a real user account.
    await LoginPage.phoneInput.setValue('60000000');
    await LoginPage.passwordInput.setValue('1');

    await LoginPage.tapLogin();

    await expect(
        LoginPage.invalidCredentialsPopup
    ).toBeDisplayed();

    const actualMessage = (
        await LoginPage.invalidCredentialsPopup.getText()
    ).trim();

    console.log(
        `[MESSAGE] ${language.name}: "${actualMessage}"`
    );

    if (actualMessage !== language.expectedError) {
        throw new Error(
            'Invalid credentials message mismatch. ' +
            `Expected: "${language.expectedError}". ` +
            `Actual: "${actualMessage}".`
        );
    }

    addResult(
        language,
        'Invalid credentials message',
        'PASS'
    );
}

// ======================================================
// SUMMARY REPORT
// ======================================================

function saveSummary() {
    fs.mkdirSync(REPORT_DIR, {
        recursive: true
    });

    const passed = RESULTS.filter(
        result => result.status === 'PASS'
    ).length;

    const failed = RESULTS.filter(
        result => result.status === 'FAIL'
    ).length;

    const summary = [
        'MY MOLDCELL - MULTILINGUAL TEST REPORT',
        `Date: ${new Date().toISOString()}`,
        `Application: ${APP_PACKAGE}`,
        '',
        'TEST RESULTS:',
        '',
        ...RESULTS.map(result =>
            `${result.language} | ${result.check} | ` +
            `${result.status}` +
            (result.details ? ` | ${result.details}` : '')
        ),
        '',
        'TOTAL:',
        `Passed: ${passed}`,
        `Failed: ${failed}`,
        `Total checks: ${RESULTS.length}`,
        `Overall result: ${failed > 0 ? 'FAILED' : 'PASSED'}`
    ].join('\n');

    fs.writeFileSync(
        path.join(REPORT_DIR, 'summary.txt'),
        summary,
        'utf8'
    );

    console.log('\n' + summary);
}

// ======================================================
// MULTILINGUAL TEST SUITE
// ======================================================

describe('My Moldcell - Multilingual Login Tests', () => {

    for (const language of LANGUAGES) {

        it(
            `${language.name}: localization and login validation`,
            async () => {
                console.log('\n================================');
                console.log(`[START] ${language.name}`);
                console.log('================================');

                let localizationFailed = false;

                try {
                    const localizationProblems =
                        await startWithLanguage(language);

                    localizationFailed =
                        localizationProblems.length > 0;

                    // Functional checks continue even if localization fails.
                    await testLoginScreen(language);
                    await testEmptyFields(language);
                    await testInvalidCredentials(language);

                    // Fail the Russian test after functional checks.
                    // The localization FAIL is already in summary.
                    if (localizationFailed) {
                        const error = new Error(
                            `[${language.bugId}] ` +
                            localizationProblems.join('; ')
                        );

                        error.localizationAlreadyRecorded = true;
                        throw error;
                    }

                    console.log(`[FINISHED] ${language.name}`);

                } catch (error) {

                    // Do not duplicate an already recorded localization FAIL.
                    if (!error.localizationAlreadyRecorded) {
                        addResult(
                            language,
                            'Test execution',
                            'FAIL',
                            error.message
                        );
                    }

                    console.error(
                        `[ERROR] ${language.name}: ${error.message}`
                    );

                    throw error;
                }
            }
        );
    }

    after(() => {
        saveSummary();
    });
});