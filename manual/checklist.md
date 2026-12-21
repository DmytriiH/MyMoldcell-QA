# Manual Test Checklist — My Moldcell

**Application:** My Moldcell (`md.moldcell.selfservice`) v1.45.0 (build 12579)  
**Environment:** Android 17 (API 37), Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi)  
**Localizations:** English (EN), Romanian (RO), Russian (RU)

| Проверка | Приоритет | Результат | Комментарий |
| --- | --- | --- | --- |
| 1. Initial launch, notification permission & language selection screen display | High | EN: Passed; RO: Passed; RU: Passed | Language screen renders cleanly in all runs. In RO and RU, `Allow` was selected on the OS notification prompt (shown in device English locale). EN copy note: `"administrate"` could be `"manage"`. |
| 2. Tapping Continue without selecting a language on initial screen | Low | EN: Failed; RO: Failed; RU: Failed | Nothing happens; no validation message or feedback is shown (`BUG-001`, UX expectation rather than a documented requirement). |
| 3. Selecting locale and navigating to Login screen | High | EN: Passed; RO: Passed; RU: Failed | EN and RO open Login cleanly in their respective languages. Selecting `Русский` switches the language screen prompt and button to Romanian (`RU_BUG-002`), though Login then opens in Russian. |
| 4. Login empty form validation | High | EN: Passed; RO: Passed; RU: Passed | Validation message shown under username field in each locale (`"Please enter your username."` / `"Nu ai introdus numele de utilizator."` / `"Пожалуйста, введите имя пользователя."`). |
| 5. Login invalid email & leading-zero phone validation | High | EN: Passed; RO: Passed; RU: Passed | Both `invalid-email` and `079000000` rejected with localized format hint requiring phone without leading `0` or valid email. |
| 6. Login empty password validation & password visibility toggle | Medium | EN: Passed; RO: Passed; RU: Passed | Empty password error shown and eye icon reveals password (`TestPass123!`) in all three locales. Minor UX note: error stays visible while typing. |
| 7. Login submission with invalid test credentials | High | EN: Passed; RO: Passed; RU: Passed | Localized invalid-credentials error shown both inline and in a popup; password cleared. Leaving Login later triggered Google Password Manager save prompt. |
| 8. User Agreement link on Login screen | Low | EN: Passed; RO: Passed; RU: Passed | Opens in-app User Agreement viewer with localized title (`User Agreement` / `Acordul Utilizatorului` / `Пользовательское Соглашение`). |
| 9. Password Recovery validation & phone normalization | High | EN: Passed; RO: Passed; RU: Passed | EN: empty, invalid email, and `079000000` validated. RU: empty and invalid email validated. RO: empty validated and `079000000` normalized to `79000000`; `invalid-email` check was not completed (tap missed shifted button). |
| 10. Registration by Moldcell number: phone input & password rules | High | EN: Passed; RO: Passed; RU: Failed | Leading `0` stripped to `79000000` in all locales; `Confirm` stays disabled. In RU, password strength, rules header, and first 4 rules appear in Romanian (`RU_BUG-003`). |
| 11. Registration password mismatch, consent checkbox & scroll check | High | EN: Passed; RO: Passed; RU: Failed | Mismatch error shown and `Confirm` stays disabled in all locales. In RU, mismatch error `"Parolele trebuie să se potrivească."` appears in Romanian (`RU_BUG-003`). |
| 12. Registration by e-mail validation | High | EN: Passed; RO: Passed; RU: Failed | Invalid email (`not-an-email`) rejected in all locales. In RU, password strength and first 4 rules still appear in Romanian (`RU_BUG-003`). |
| 13. Back navigation from Registration form (system Back & in-app `<`) | Medium | EN: Passed; RO: Passed; RU: Passed | Returns directly to Login or Password Recovery (skipping registration method selection in all locales). Logged as an open question to confirm intended behavior. |
| 14. Offline login error & recovery after network restore | High | EN: Passed; RO: Passed; RU: Passed | EN shows `"Connection error occured while loading."` (typo `EN_BUG-002`). RO (`"Eroare de conexiune"`) and RU (`"Ошибка подключения при загрузке"`) have no typos. Retry after reconnect works in all locales. |

**Summary:** 14 checks × 3 locales = **42 executions** — **35 Passed**, **7 Failed**, **0 Blocked**, **0 Not run** (EN: 13/1, RO: 13/1, RU: 9/5).
