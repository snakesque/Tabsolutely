// background.js

// This event runs whenever a new tab is created
chrome.tabs.onCreated.addListener((tab) => {
    console.log("A new tab was created:", tab);
});

// This event runs whenever a tab is removed (closed)
chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
    console.log("A tab was closed. ID:", tabId)
});