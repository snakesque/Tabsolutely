// popup.js

// When the popup loads, run this
document.addEventListener("DOMContentLoaded", () => {
    //===SEARCH BAR===
    const searchBar = document.getElementById("searchBar");

    //===GROUP/UNGROUP BUTTONS===
    // Get a reference to the <button> element in popup.html
    const groupButton = document.getElementById("groupButton");
    const ungroupButton = document.getElementById("ungroupButton");
    
    //===UNDO LAST CLOSED===
    const undoPrompt = document.getElementById("undoPrompt");
    const undoText = document.getElementById("undoText");
    const undoBtn = document.getElementById("undoBtn");
    let lastClosedTab = null;

    //===TABS CONTAINER and TAB COUNT===
    // Get a reference to the <div> element in popup.html
    const tabsList = document.getElementById("tabsContainer");
    // Get a reference to the <span> element in popup.html
    const tabCount = document.getElementById("tabCount");
    

    // Helper: Render Tabs (flat or grouped)
    function renderTabs(tabs, grouped = false) {
        tabsList.innerHTML = ""; // clear previous

        if (grouped) {
            // group by domain
            const groups = {};
            tabs.forEach(tab => {
                // Create a new URL object for domain
                const domain = new URL(tab.url).hostname;
                // One-line flow saying...
                // if domain, doesn't exist, add the domain to new list
                if (!groups[domain]) groups[domain] = [];
                groups[domain].push(tab);
            });

            // Render each group
            for (const domain in groups) {
                const groupTitle = document.createElement("h4");
                groupTitle.textContent = domain;
                tabsList.appendChild(groupTitle);

                groups[domain].forEach(tab => {
                    // Create list element
                    const listItem = document.createElement("span"); // <-- not <li>
                    listItem.textContent = tab.title;
                    // Create removeButton
                    const removeButton = document.createElement("button");
                    removeButton.textContent = "❌";
                    removeButton.classList.add("remove-btn");

                    // Add event listeners on the tabs and buttons
                    listItem.addEventListener("click", () => {
                        chrome.tabs.update(tab.id, { active: true });
                    });

                    removeButton.addEventListener("click", (e) => {
                        e.stopPropagation();

                        // Save tab info before closing
                        lastClosedTab = {
                            url: tab.url,
                            title: tab.title,
                            index: tab.index
                        };

                        // Show undo prompt at the bottom
                        undoText.textContent = `"${lastClosedTab.title}" closed.`;
                        undoPrompt.style.display = "flex";
                                            
                        // Hide after 7 seconds if not undone
                        setTimeout(() => {
                            undoPrompt.style.display = "none";
                            lastClosedTab = null;
                        }, 7000);

                        chrome.tabs.remove(tab.id, () => {
                            console.log("Tab closed:", tab.title);
                            updateTabCount();
                        });
                    });
                    
                    const wrapper = document.createElement("li"); // --> one <li> per tab
                    wrapper.appendChild(listItem);
                    wrapper.appendChild(removeButton);
                    tabsList.appendChild(wrapper);
                });
            }
        } else {
            // flat List
            tabs.forEach(tab => {
                const listItem = document.createElement("span");
                listItem.textContent = tab.title;
                const removeButton = document.createElement("button");
                removeButton.textContent = "❌";
                removeButton.classList.add("remove-btn");

                listItem.addEventListener("click", () => {
                    chrome.tabs.update(tab.id, { active: true });
                });

                removeButton.addEventListener("click", (e) => {
                        e.stopPropagation();

                        // Save tab info before closing
                        lastClosedTab = {
                            url: tab.url,
                            title: tab.title,
                            index: tab.index
                        };

                        // Insert undo prompt in place of the removed tab
                        // Show undo prompt at the bottom
                        undoText.textContent = `"${lastClosedTab.title}" closed.`;
                        undoPrompt.style.display = "flex";
                                            
                        // Hide after 7 seconds if not undone
                        setTimeout(() => {
                            undoPrompt.style.display = "none";
                            lastClosedTab = null;
                        }, 7000);

                        chrome.tabs.remove(tab.id, () => {
                            console.log("Tab closed:", tab.title);
                            updateTabCount();
                        });
                    });

                // Add the elements the html
                const wrapper = document.createElement("li");
                wrapper.appendChild(listItem);
                wrapper.appendChild(removeButton);
                tabsList.appendChild(wrapper);
            });
        }
    }

    // Helper: refreshTabs Function (logic by ChatGPT)
    function refreshTabs(query = "", grouped = false) {
        chrome.tabs.query({ currentWindow: true }, (tabs) => {
            let filteredTabs = tabs;

            // Filter if search query
            if (query) {
                filteredTabs = tabs.filter(tab => {
                    const domain = new URL(tab.url).hostname;
                    return tab.title.toLowerCase().includes(query) ||
                        domain.toLowerCase().includes(query);
                });
            }

            renderTabs(filteredTabs, grouped);
            updateTabCount(); // update the number of tabs
        });
    }

    // HELPER: GET DYNAMIC TAB COUNT
    function updateTabCount() {
        chrome.tabs.query({ currentWindow: true }, (tabs) => {
            tabCount.textContent = `Tabs: ${tabs.length}`;
        });
    }

    // Default view: flat list
    chrome.storage.local.get("grouped", (data) => {
        // Nullish Coalescing Operater (help from ChatGPT)
        const grouped = data.grouped ?? false;
        refreshTabs("", grouped);
    });

    // Group View: on-button-click
    groupButton.addEventListener("click", () => {
        chrome.storage.local.set( { grouped: true });
        /* The "" doesn't mean anything for this event, this func is just 
            multi-purpose and removes redundant typing of chrome.tabs.query*/
        refreshTabs("", true);
    });

    // Ungroup View: Bring back default view
    ungroupButton.addEventListener("click", () => {
        chrome.storage.local.set({ grouped: false });
        refreshTabs("", false);
    });

    searchBar.addEventListener("input", () => {
        const query = searchBar.value.toLowerCase();

        // For search display flat or grouped (whatever is current state)
        chrome.storage.local.get("grouped", (data) => {
            const grouped = data.grouped ?? false;
            refreshTabs(query, grouped); // Show filtered results, grouped if active
        });
    });

    // Undo Button Event Listener
    undoBtn.addEventListener("click", ()  => {
        if (!lastClosedTab) return;

        chrome.tabs.create({
            url: lastClosedTab.url,
            index: lastClosedTab.index,
            active: false // Keeps you in your current tab
        }, () => {
            // hide the undo prompt again
            undoPrompt.style.display = "none";
            lastClosedTab = null; // reset
            refreshTabs();
        });
    });

    // Listen for tab changes outside popup (idea by ChatGPT)
    chrome.tabs.onCreated.addListener(() => updateTabCount());
    chrome.tabs.onRemoved.addListener(() => updateTabCount());
});