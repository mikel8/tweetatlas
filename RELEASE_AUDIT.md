# TweetAtlas release audit

Status: ready for manual package review; not submitted.

The extension has no scraping, automated scrolling, background collection, private API, cookie extraction, or rate-limit circumvention. Guided Reading only builds a URL and uses `chrome.tabs.update` after an explicit button click. Imported-library functionality is secondary and local-only.

Permissions are limited to `storage`, `tabs`, and `sidePanel`. `tabs` is required to navigate the active tab and focus the workspace. No host permissions are requested.

Branding uses TweetAtlas and descriptive nominative references to X. The listing must not imply affiliation, endorsement, complete archives, or guaranteed search coverage.

Pre-submission requirements: host the privacy and support pages at stable HTTPS URLs; create screenshots from the final build; verify the ZIP by loading it unpacked; inspect side-panel onboarding, navigation, persistence, and no-network behavior in Chrome; then manually create a new listing under publisher `michaellu8`. Do not select or update BlogAtlas.
