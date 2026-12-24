# TweetAtlas

Private, local-only Chrome extension workspace for reading user-supplied public X post URLs. This is a separate project and does not modify BlogAtlas.

## Install

Open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select this directory. Open the extension's **Options** page for the full workspace.

## Scope and caveat

TweetAtlas stores collections only in `chrome.storage.local`. It has no API, backend, login, cookie access, automated scrolling, or private endpoint access. The current build supports pasted URLs and native X search assistance. Visible-page collection is intentionally not enabled by default and must not be represented as authorized by X. X Terms currently prohibit crawling/scraping without permission; this private build does not change that limitation.

## Validation

The implementation preserves the isolated feasibility artifacts in the parent project. A future validation pass should cover collection creation, URL deduplication, date navigation, progress persistence, backup/restore, and responsive/accessibility behavior before any broader distribution.
