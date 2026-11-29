# Journal Search for Roll20

This browser extension adds a search bar to the Roll20 journal, allowing you to quickly find characters, handouts, and notes by filtering entries in real-time and hiding empty folders. It works automatically when you load Roll20.

> This is an unofficial, community-made extension. It is not affiliated with or endorsed by Roll20.

<div style="display: flex;">
  <img src="assets/searchBarDarkEmptyEntitySearch.png" alt="Search Bar Dark Empty Entity Search" />
  <img src="assets/searchBarDarkEmptyFolderSearch.png" alt="Search Bar Dark Empty Folder Search" />

  <img src="assets/searchBarDarkFilledEntitySearch.png" alt="Search Bar Dark Filled Entity Search" />
  <img src="assets/searchBarDarkFilledFolderSearch.png" alt="Search Bar Dark Filled Folder Search" />
</div>

## How It Works

You can type in the search box to filter entries in real-time. The mode switch allows you to toggle between two search modes:

- **Entry Search**: Filters individual journal entries (characters, handouts, notes) based on the search term. Only entries that match the search term will be displayed, and folders containing no matching entries will be hidden.
- **Search by Item, Including Folders**: Filters both individual entries and folders based on the search term. Folders that match the search term will be displayed along with their contents, and all parent folders will be shown to maintain the folder hierarchy. This is the default mode and should fit most use cases unless there are certain folders named like items.

## Installation

Install the extension from your browser's add-on store. It updates automatically.

- **Mozilla Firefox** (version 140 or newer): [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/journal-search-for-roll20/)
- **Chromium-based browsers** (e.g. Google Chrome, Brave, Opera GX): [Chrome Web Store](https://chromewebstore.google.com/search/Journal%20Search%20for%20Roll20)

### Manual Installation (Development)

1. Download the ZIP file from the [latest release](https://github.com/Wholffe/Roll20JournalSearch/releases) or clone this repository.
2. Extract the ZIP file.

#### Chromium-Based Browsers
3. Open `chrome://extensions/`
4. Enable **Developer mode**
5. Click **"Load unpacked"**
6. Select the folder with the extension files

#### Mozilla Firefox
3. Open `about:debugging#/runtime/this-firefox`
4. Click **"Load Temporary Add-on"**
5. Select the `manifest.json` file

Temporary add-ons are removed when Firefox restarts.

## Contribution

Contributions to this repository are welcome! If you have additional ideas or improvements, feel free to submit pull requests.

## License

This repository is licensed under the [MIT License](./LICENSE).