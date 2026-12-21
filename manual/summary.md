# Manual Test Summary — My Moldcell

## 1. Application & Environment
- **Application:** My Moldcell (`md.moldcell.selfservice`), v1.45.0 (build 12579)
- **Device / OS:** Google `sdk_gphone64_x86_64` emulator (1080×2400, 420 dpi), Android 17 (API 37)
- **Localizations Tested:** English, Romanian, Russian

## 2. Scope
- **Tested:** Notification permission prompt, language selection, Login (validation, password toggle, invalid credentials, User Agreement), Password Recovery (empty, invalid email in EN/RU, leading-zero phone normalization in EN/RO), Registration (method choice, phone/e-mail forms, password rules, mismatch, consent checkbox), Back navigation, and offline login/recovery. *(In Romanian Password Recovery, the `invalid-email` check was not completed because the tap missed the shifted button.)*
- **Out of Scope / Not Tested:** Post-login authenticated functionality, real OTP delivery via SMS or email, valid registration submission, and accessibility testing (TalkBack, increased system font sizes).

## 3. Test Results

| Localization | Total | Passed | Failed |
| ------------ | -----: | -----: | -----: |
| English      |    14 |     13 |      1 |
| Romanian     |    14 |     13 |      1 |
| Russian      |    14 |      9 |      5 |
| Total        |    42 |     35 |      7 |

0 Blocked, 0 Not run, and 0 application crashes across all three runs. See [checklist.md](checklist.md).

## 4. Found Defects & Risks
Some issues were founded (see [bugs.md](bugs.md)). They are not critical to core functionality, but they affect localization quality and user experience:
1. **RU_BUG-003** *(Medium / High)* — Romanian text in Russian registration password rules and mismatch error.
2. **RU_BUG-002** *(Medium / Medium)* — Romanian text on the language selection screen after selecting `Русский`.
3. **BUG-001** *(Low / Low)* — Registered UX issue: no feedback when tapping `Continue` without selecting a language on the initial screen.
4. **EN_BUG-002** *(Low / Low)* — Typo in English offline error message (`"occured"`).

**Key Risks & Open Questions:**
- Mixed Romanian strings in the Russian registration flow may confuse Russian-speaking users.
- Back navigation from Registration skips the method selection screen (open question: confirm if intended).
- Opening User Agreement offline shows a WebView `net::ERR_INTERNET_DISCONNECTED` error instead of a user-friendly offline message.

## 5. Next Steps (With One Extra Day)
- Test with TalkBack enabled and increased system font sizes (`130–200%`) to check layout wrapping and clipping.
- Test slow/throttled connections, request timeouts, rapid double-taps, and app kill/restore state.
- Complete the missed `invalid-email` check on Romanian Password Recovery and test input edge cases (max length, spaces, paste behavior).
