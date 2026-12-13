# IPB Bank

A campus banking prototype for students and staff. Explore a sample account, make a simulated transfer, and see how spending changes over a week or a month.

**Expo SDK 58** · **React Native 0.88** · **React 19** · **JavaScript**

![Welcome screen, account dashboard and spending insights](docs/IPB-design-preview.png)

> **Demo only.** Sign-in accepts any two non-empty values. The app keeps account changes in memory and moves no real money. Use fictional information throughout, including during account setup and recovery.

## Run locally

Use Node.js 24.3 or later in the 24.x line, npm and an Expo Go client compatible with SDK 58. From the repository root, run

```sh
npm ci
npm start
```

Connect your phone and computer to the same Wi-Fi network and scan the QR code in the terminal. The start script requests LAN port `8058`. If Expo Go keeps reloading, stop Metro, run `npm start -- --clear` and scan the new code. Check that the address belongs to your Wi-Fi adapter.

For a browser preview, run `npx expo start --web`. The web branch locator uses an illustrated map in place of the native map.

## Try the demo

1. Choose **Sign in** and enter `demo` for both fields.
2. On **Home**, hide and reveal the balance, then try a small transfer.
3. Check **Activity** for the entry. In **Insights**, switch between 7 and 30 days to compare category totals.
4. Open **Profile** to explore card limits, notification preferences and branch locations. Reload the app to restore the sample account.

<details>
<summary>View account setup, profile and settings screens</summary>

![Sign-in, account creation and password recovery](docs/IPB-access-preview.png)
![Profile, personal details and security controls](docs/IPB-profile-preview.png)
![Notification settings, app preferences and branch locator](docs/IPB-settings-preview.png)

</details>

## How it works

| Area | Implementation |
| --- | --- |
| Navigation | [App.js](App.js) registers the screens. [PagerContext](contexts/PagerContext.js) manages navigation history. |
| Account | [AccountContext](contexts/AccountContext.js) holds the sample profile, card controls, preferences and ledger. |
| Transactions | [ledger.js](utils/ledger.js) stores integer cents, rejects duplicate IDs and overdrafts, and groups spending by local calendar day. |
| Interface | [Screens](screens/) compose [shared components](components/) for authentication, banking and settings. |

## Development

Run `npm test` to check decimal input, euro formatting, posting rules and date boundaries. Run `npx expo export --platform android` to check that Metro can bundle the app and its assets. The GitHub Actions workflow runs both checks on pushes and pull requests.

For UI changes, include a screenshot and the platform tested. Keep credentials, signing files and personal data out of commits and issue reports.

## Project scope

This independent interface study simulates account access, identity checks and payment flows. Brand names and sample imagery imply no endorsement. The Android configuration uses debug signing for development.
