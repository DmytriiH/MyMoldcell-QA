async function checkText(element, expected, elementName) {
    let actual = "";
    try {
        await element.waitForDisplayed({ timeout: 10000 });
        actual = (await element.getText()).trim();
        return {
            element,
            expected,
            actual,
            status: actual.includes(expected) ? "PASS" : "FAIL"
        };
    } catch (error) {
        return {
            element: elementName,
            expected,
            actual: actual || "Element not found",
            status: "FAIL",
            error: error.message
        };
    }
}

async function checkLocalization(language, elements, translations) {
    const expected = translations.languages[language];
    if (!expected) throw new Error("Unsupported language: " + language);

    const results = [];
    results.push(await checkText(elements.welcome, expected.welcome, "Welcome text"));
    results.push(await checkText(elements.continueButton, expected.continueButton, "Continue button"));

    results.forEach(result => {
        console.log(`[LOCALIZATION ${result.status}] ${language} | ${result.element} | Expected: "${result.expected}" | Actual: "${result.actual}"`);
    });

    return results;
}

module.exports = { checkText, checkLocalization };
