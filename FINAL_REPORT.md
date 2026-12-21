# My Moldcell — QA Test Report

## 1. Application and Environment


| Parameter            | Value                        |
| -------------------- | ---------------------------- |
| Application          | My Moldcell                  |
| Version              | 1.45.0 (build 12579)         |
| Package              | `md.moldcell.selfservice`    |
| Platform             | Android                      |
| Emulator             | Google `sdk_gphone64_x86_64` |
| Android version      | 17 (API 37)                  |
| Automation framework | Appium 4.1.0                 |
| Test framework       | WebdriverIO 10.2.0           |
| Localizations        | English, Romanian, Russian   |


## 2. Test Scope

Manual and automated testing focused on pre-authorization application functionality.

### Areas Covered

- Application launch and notification permission prompt
- Language selection and localization
- Login screen and input validation
- Password visibility toggle
- Invalid credentials handling
- Password recovery validation
- Registration entry points and forms
- Password rules and password mismatch validation
- Consent checkbox
- Back navigation
- Selected offline scenarios and recovery after network restoration

### Excluded from Scope

- Authenticated functionality
- Payments and paid services
- Tariff changes
- Successful registration submission
- Real OTP delivery through SMS or email

## 3. Manual Testing Results

A total of 42 test checks were executed across three localizations.


| Localization | Total  | Passed | Failed | Blocked | Not Run |
| ------------ | ------ | ------ | ------ | ------- | ------- |
| English      | 14     | 13     | 1      | 0       | 0       |
| Romanian     | 14     | 13     | 1      | 0       | 0       |
| Russian      | 14     | 9      | 5      | 0       | 0       |
| **Total**    | **42** | **35** | **7**  | **0**   | **0**   |


No application crashes were observed during the three recorded runs.

## 4. Defects and Findings

Four unique issues were registered.

### RU_BUG-002 — Incorrect Localization on Language Selection Screen

- **Severity:** Medium
- **Priority:** Medium
- **Description:** After selecting Russian (`Русский`), the welcome text and Continue button remain in Romanian.
- **Impact:** Russian-speaking users see inconsistent localization during language selection.

### RU_BUG-003 — Romanian Text in Russian Registration Flow

- **Severity:** Medium
- **Priority:** High
- **Description:** Password rules and the password mismatch message are displayed in Romanian instead of Russian.
- **Impact:** Users may misunderstand password requirements and validation feedback.

### BUG-001 — Missing Feedback on Initial Language Selection

- **Severity:** Low
- **Priority:** Low
- **Description:** No validation feedback is displayed when Continue is tapped without selecting a language.

### EN_BUG-002 — Typographical Error in Offline Error Message

- **Severity:** Low
- **Priority:** Low
- **Description:** The English offline error message contains `occured` instead of `occurred`.

## 5. Automated Testing Results

The automated UI suite was executed using Appium and WebdriverIO.


| Metric       | Result |
| ------------ | ------ |
| Total checks | 12     |
| Passed       | 11     |
| Failed       | 1      |


The failed check is the expected reproduction of `RU_BUG-002`.

### Automated Coverage

- Language selection and localization (EN / RU / RO)
- Login screen localization
- Empty-field validation
- Invalid credentials message

English and Romanian checks passed.

Russian login screen and login validation checks passed. The Russian language selection localization check reproduced the known defect.

Execution reports and screenshots are available in `automation/reports/`.

## 6. Risks and Limitations

The following areas were not fully verified:

- Successful registration with valid test data
- Real OTP delivery through SMS or email
- Authenticated application functionality
- Accessibility with TalkBack
- Layout behavior with enlarged system fonts
- Slow network and request timeout behavior
- Retry behavior and rapid repeated interactions
- Application recovery after process termination and restoration

Additionally, the Romanian invalid-email check in Password Recovery was not completed because the tap missed the shifted button.

## 7. Recommendations

1. Fix and retest `RU_BUG-002` and `RU_BUG-003`.
2. Complete registration and password recovery testing with valid test data.
3. Verify accessibility with TalkBack and increased font sizes.
4. Test network interruptions, request timeouts and retry behavior.
5. Verify application state restoration after process termination.
6. Confirm expected Back navigation behavior from the registration flow.

## 8. Execution Time

Actual total execution time was not consistently recorded and is therefore not reported.

## 9. Conclusion

Testing identified localization inconsistencies affecting the Russian-language experience, as well as two low-priority usability and text-quality issues.

The automated suite successfully reproduced the known Russian localization defect.

The application completed the recorded manual test runs without crashes. However, registration completion, OTP delivery, authenticated functionality and accessibility remain outside the verified coverage.
