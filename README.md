# TABSOLUTELY

## Video Demo: [YouTube Link](https://youtu.be/_BKcnYKZKXQ)

## Description

Tabsolutely is a Google Chrome extension designed to help users manage multiple browser tabs efficiently. As someone who frequently ends up with dozens of open tabs, I created this extension to quickly navigate, organize, and manage them without losing track. It allows users to view all tabs in their current window, close tabs directly from the popup, group related tabs by domain, and undo the last closed tab.

Developed as part of my CS50x final project, Tabsolutely combines frontend JavaScript, Chrome Extension APIs, and basic UI design principles (vanilla CSS). The extension demonstrates practical use of Chrome’s tabs API, event handling, storage management, and user interface considerations to ensure a smooth experience.

## File Descriptions

### `popup.html`

Contains the HTML structure for the extension’s popup window, including:

* A **search bar** for filtering tabs by title or domain.
* **Group** and **Ungroup buttons** to toggle between grouped and flat tab views.
* A **tab container** for dynamically listing tabs.
* An **Undo prompt** that appears when a tab is closed.

### `popup.js`

Handles the extension’s interactive functionality, including:

* **Rendering Tabs:** `renderTabs()` displays all tabs in a flat list or grouped by domain, each with a clickable title and a close button.
* **Search Functionality:** Filters tabs in real-time by title or domain.
* **Tab Grouping:** Groups tabs visually by domain; grouping does not modify Chrome’s native tab groups.
* **Undo Closed Tab:** Tracks and restores the last closed tab using the Undo button, with a 7-second prompt.
* **Dynamic Tab Count:** Updates the displayed number of tabs whenever tabs are created or closed.
* **Event Listeners:** Manages click events for switching tabs, closing tabs, grouping/ungrouping, search input, and the Undo button.

### `background.js`

Handles background tasks for the extension, such as monitoring tab events, managing background scripts, or other persistent tasks required for the extension’s functionality.

### `manifest.json`

Defines the Chrome extension metadata including name, version, permissions (e.g., `tabs`), and popup configuration. This file is required for Chrome to recognize and load the extension.

### `styles.css`

Contains the styling for the popup interface, ensuring a clean and user-friendly layout. Styles include tab lists, buttons, grouping headers, and the undo prompt.

### `README.md`

Provides project documentation, including purpose, features, file structure, design choices, installation instructions, and acknowledgements.

## Installation

To install Tabsolutely:

1. Clone or download the repository:

   ```bash
   git clone https://github.com/snakesque/Tabsolutely.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the folder containing this project.
5. The extension icon will appear in the Chrome toolbar. Click it to open the popup and start managing tabs.

*Note:* The extension works only in the current Chrome profile and does not sync across devices.

## Design Choices

### Extension UI

Focused on minimal and functional design using plain HTML, CSS, and JavaScript. Tabs are displayed clearly with titles and close buttons. Grouping is visually indicated using domain headings.

### Tab Management Logic

Kept scope simple for CS50: the undo functionality only tracks the last closed tab. Multi-undo and tab cloning were considered but would increase complexity.

### Search and Grouping

Dynamic search allows quick filtering of tabs. Grouping by domain visually organizes tabs without altering Chrome’s internal tab groups.

### Limitations

* Undo supports only one tab at a time.
* Tab grouping is visual only.
* Undo prompt lasts 7 seconds; after that, the tab is permanently closed.
* Only supports tabs in the current Chrome window.

### User Experience

* Clicking a tab title switches to that tab instantly.
* Close button allows undo within 7 seconds to prevent accidental tab loss.
* Tab count updates automatically for real-time feedback.

### Learning Outcomes

* Working with Chrome Extension APIs (`chrome.tabs`, `chrome.storage`)
* DOM manipulation and dynamic UI updates with JavaScript
* Handling asynchronous callbacks
* Basic UX design for browser utilities

## Acknowledgements

* CS50x course materials
* Chrome Developer Documentation
* Mozilla Developer Network (MDN) for JavaScript and web development resources
