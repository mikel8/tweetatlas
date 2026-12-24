# TweetAtlas release procedure

TweetAtlas is a local-only Chrome extension. Releases must be built from this repository and reviewed before any store upload.

## Validate

```sh
node guided_test.js
node import_regression_test.js
node archive_import_test.js
node test.js
node ui_interaction_test.js
node --check app.js
node --check sidepanel.js
```

Confirm `manifest.json` contains no host permissions, content scripts, remote code, or test accounts. Confirm the privacy and store disclosures still match the implementation.

## Package

From the TweetAtlas directory, create a ZIP containing only production files listed by `manifest.json` and the release documentation. Exclude test fixtures from the uploaded package when the store review package does not require them. Inspect the ZIP with `unzip -l` and record its SHA-256.

## Manual release gates

Load the unpacked directory in Chrome, verify onboarding and guided navigation, then reload the extension and verify local progress persists. Capture current screenshots from the installed extension. Upload only after the Chrome Web Store questionnaire, permissions, privacy policy, support URL, and disclosure text have been checked against the current source.

Never add scraping, automated scrolling, background collection, cookie access, private X endpoints, or paid API dependencies.
