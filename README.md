# My Moldcell — QA Test Assignment

## Project Overview

QA testing of the My Moldcell Android application, covering manual functional testing and automated UI checks across three localizations.

### Application

- **Application:** My Moldcell
- **Version:** 1.45.0 (build 12579)
- **Package:** `md.moldcell.selfservice`
- **Platform:** Android
- **Tested OS:** Android 17 (API 37)
- **Emulator:** Google `sdk_gphone64_x86_64`

### Testing Approach

- Manual functional and exploratory testing
- Localization testing (English, Romanian, Russian)
- UI automation using Appium and WebdriverIO
- Defect reporting with screenshots and video evidence

## Project Structure

```
MyMoldcell/
├── automation/       # Appium + WebdriverIO tests
│   ├── reports/      # Automation execution reports
│   └── test/         # Test specs, page objects and helpers
├── bugs/             # Defect evidence
├── manual/           # Manual test documentation and raw logs
├── ScreenShots/      # Manual testing screenshots
├── _archive/         # Archived diagnostic files and backups
├── README.md
└── FINAL_REPORT.md
```

## Requirements

- Node.js 24
- Java 17
- Android SDK and Android Emulator
- Appium 4.1.0
- WebdriverIO 10.2.0

## Running Automated Tests

1. Start the Android emulator.
2. Open PowerShell in the project directory.
3. Navigate to the automation folder:

```
cd D:\Testing_MyMoldcell\automation
```

4. Install dependencies if needed:

```
npm ci
```

5. Run the automated test suite:

```
npm test
```

The test command uses the WebdriverIO configuration in `wdio.conf.js`.

## Automated Test Results

Latest recorded execution:


| Metric       | Result |
| ------------ | ------ |
| Total checks | 12     |
| Passed       | 11     |
| Failed       | 1      |


The failed check reproduces the known localization defect `RU_BUG-002`.

English and Romanian checks passed. Russian login and validation checks passed.

See `automation/reports/` for execution reports and evidence.

## Manual Test Results


| Localization | Total  | Passed | Failed |
| ------------ | ------ | ------ | ------ |
| English      | 14     | 13     | 1      |
| Romanian     | 14     | 13     | 1      |
| Russian      | 14     | 9      | 5      |
| **Total**    | **42** | **35** | **7**  |


Four unique issues were registered.

## Main Findings

- `RU_BUG-002` — Romanian welcome text and Continue button remain after Russian is selected.
- `RU_BUG-003` — Romanian password rules and password mismatch message appear in the Russian registration flow.
- `BUG-001` — No feedback when Continue is tapped without selecting a language.
- `EN_BUG-002` — Typo `occured` in the English offline error message.

## Scope Limitations

- Authenticated functionality was not tested.
- Successful registration submission was not verified.
- Real OTP delivery through SMS or email was not verified.
- Accessibility testing with TalkBack and enlarged fonts was not performed.

See `FINAL_`[`REPORT.md`](http://REPORT.md) for the consolidated test report.
