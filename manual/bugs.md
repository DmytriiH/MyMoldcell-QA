# Bug Reports — My Moldcell

## BUG-001: No validation feedback when tapping Continue without selecting a language on the initial screen

- **Title:** No validation feedback when tapping Continue without selecting a language on the initial screen
- **Environment:** My Moldcell v1.45.0 (build 12579), Android 17 (API 37), Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi)
- **Preconditions:** Application is launched and the initial language selection screen is displayed (before any language is selected; UI is in English).
- **Steps to Reproduce:**
  1. Launch My Moldcell.
  2. Do not select any language option.
  3. Tap `Continue`.
- **Expected Result:** The application should provide clear feedback that a language must be selected before continuing (or disable `Continue` until a language is chosen). This is a UX expectation, not a confirmed specification requirement.
- **Actual Result:** Nothing happens. No validation message or visible feedback is displayed.
- **Severity:** Low
- **Priority:** Low
- **Evidence:**
  - Screenshot: [BUG-001.png](../bugs/BUG-001.png)
  - Screencast: [BUG-001.webm](../bugs/BUG-001.webm)



---

## EN_BUG-002: Typo in English offline error message

- **Title:** Typo in English offline error message (`occured` instead of `occurred`)
- **Environment:** My Moldcell v1.45.0 (build 12579), Android 17 (API 37), Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi), English localization
- **Preconditions:** English is selected. Device has no internet connection (Wi-Fi and mobile data turned off). User is on the Login screen.
- **Steps to Reproduce:**
  1. Enter a valid-format test email and password on the Login screen.
  2. Disable Wi-Fi and mobile data.
  3. Tap `Login`.
- **Expected Result:** The error message should say: `"Connection error occurred while loading."`
- **Actual Result:** The error message contains a typo: `"Connection error occured while loading."`
- **Severity:** Low
- **Priority:** Low
- **Evidence:**
  - Screenshot: [EN_BUG-002.png](../bugs/EN_BUG-002.png)
  - Logcat: [EN_Log_Offline_Error_19-41.txt](../Logs/English/EN_Log_Offline_Error_19-41.txt)

---

## RU_BUG-002: Romanian text displayed after selecting Russian on the language screen

- **Title:** Romanian text displayed after selecting Russian on the language selection screen
- **Environment:** My Moldcell v1.45.0 (build 12579), Android 17 (API 37), Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi)
- **Preconditions:** Application is launched and the initial language selection screen is displayed.
- **Steps to Reproduce:**
  1. Launch My Moldcell and allow notifications.
  2. Tap the `Русский` radio button.
- **Expected Result:** The prompt text and action button on the language selection screen should be displayed in Russian (e.g., `"Продолжить"`).
- **Actual Result:** The prompt text and button switch to Romanian: `"Acum e și mai simplu să-ți administrezi contul! Selectează limba."` and `"Continuă"`. (After tapping `"Continuă"`, the Login screen opens in Russian.)
- **Severity:** Medium
- **Priority:** Medium
- **Evidence:**
  - Screenshot: [RU_BUG-002.png](../bugs/RU_BUG-002.png)
  - Screencast: [RU_BUG-002.webm](../bugs/RU_BUG-002.webm)

---

## RU_BUG-003: Romanian text displayed in Russian registration password rules and mismatch error

- **Title:** Romanian text displayed in Russian registration password rules and mismatch error
- **Environment:** My Moldcell v1.45.0 (build 12579), Android 17 (API 37), Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi), Russian localization
- **Preconditions:** Russian (`Русский`) is selected. User is on the Registration form (`заполните форму для регистрации`).
- **Steps to Reproduce:**
  1. Open `Регистрация` → `С номером Moldcell` (or `С электронной почтой`).
  2. Enter `abcdef12` in `Пароль`.
  3. Enter `ABCDEFGH` in `Подтвердите пароль`.
- **Expected Result:** Password strength, all password requirements, and the mismatch error should be displayed in Russian.
- **Actual Result:** The following strings appear in Romanian instead of Russian:
  - Strength label: `"Slabă – nesigură, ușor de spart."` / `"Medie – parolă acceptabilă, dar îmbunătățibilă."`
  - Header and first 4 rules: `"Parola trebuie să conțină:"`, `"Lungimea minimă: 8 caractere."`, `"Conține cel puțin o literă mică (ex: a-z)."`, `"Conține cel puțin o literă mare (ex: A-Z)."`, `"Conține cel puțin o cifră (ex: 0–9)."` (only `"Не может содержать имя пользователя."` is in Russian).
  - Mismatch error: `"Parolele trebuie să se potrivească."`
- **Severity:** Medium
- **Priority:** High
- **Evidence:**
  - Screenshot: [RU_BUG-003.png](../bugs/RU_BUG-003.png)