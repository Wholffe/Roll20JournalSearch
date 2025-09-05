function waitForElement(selector, callback, timeout = 10000) {
    const startTime = Date.now();
    const observer = new MutationObserver(() => {
        const element = document.querySelector(selector);
        if (element) {
            observer.disconnect();
            callback(element);
        } else if (Date.now() - startTime > timeout) {
            observer.disconnect();
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

function createSearchBox() {
    const searchBox = document.createElement("input");
    searchBox.type = "text";
    searchBox.id = "journalSearch";
    searchBox.placeholder = "Search for item...";
    return searchBox;
}

function createModeSwitch() {
    const modeSwitchWrapper = document.createElement("div");
    modeSwitchWrapper.classList.add("search-mode-toggle");

    const modeSwitch = document.createElement("input");
    modeSwitch.type = "checkbox";
    modeSwitch.id = "journalSearchModeSwitch";

    const label = document.createElement("label");
    label.htmlFor = "journalSearchModeSwitch";

    modeSwitch.addEventListener("change", () => toggleSearchMode(modeSwitch.checked));

    modeSwitchWrapper.appendChild(modeSwitch);
    modeSwitchWrapper.appendChild(label);

    return modeSwitchWrapper;
}

function searchFolders(filter) {
    const folders = document.querySelectorAll("#journal .content .dd-folder");

    folders.forEach(folder => {
        const titleElement = folder.querySelector(".folder-title");
        if (!titleElement) return;

        const title = titleElement.textContent.toLowerCase();
        const matches = title.includes(filter);

        if (matches) {
            showFullFolderHierarchy(folder);
        }
    });
}

function showFullFolderHierarchy(folder) {
    folder.style.display = "";
    showParentFolder(folder);
    showFolderContentsRecursive(folder);
}

function showParentFolder(folder) {
    let parentFolder = folder.parentElement.closest(".dd-folder");
    while (parentFolder) {
        parentFolder.style.display = "";
        parentFolder = parentFolder.parentElement.closest(".dd-folder");
    }
}

function showFolderContentsRecursive(folder) {
    folder.style.display = "";
    const subfolders = folder.querySelectorAll(":scope > .dd-list > .dd-folder");
    subfolders.forEach(subfolder => showFolderContentsRecursive(subfolder));

    const items = folder.querySelectorAll(":scope > .dd-list > .journalitem");
    items.forEach(item => item.style.display = "");
}

function searchEntries(filter) {
    const entries = document.querySelectorAll("#journal .content .journalitem");
    const folders = document.querySelectorAll("#journal .content .dd-folder");

    entries.forEach(entry => {
        entry.style.display = entry.textContent.toLowerCase().includes(filter) ? "" : "none";
    });

    folders.forEach(folder => {
        const visibleEntries = folder.querySelectorAll(".journalitem:not([style*='display: none'])");
        folder.style.display = visibleEntries.length > 0 ? "" : "none";
    });
}

function filterEntries() {
    const filter = document.getElementById("journalSearch").value.toLowerCase();

    searchEntries(filter);
    if (searchByFolder) {
        searchFolders(filter);
    }
}

function toggleSearchMode(isFolderSearch) {
    searchByFolder = isFolderSearch;
    const searchBox = document.getElementById("journalSearch");
    const modeSwitch = document.getElementById("journalSearchModeSwitch");
    modeSwitch.checked = searchByFolder;
    searchBox.placeholder = searchByFolder ? "Search for item, including folders..." : "Search for item...";
    filterEntries();
}

function expandAllFolders() {
    const expandButtons = document.querySelectorAll('#journal .dd-folder > button[data-action="expand"]');
    expandButtons.forEach(btn => {
        if (btn.style.display !== "none") {
            btn.click();
        }
    });
}

function collapseAllFolders() {
    const collapseButtons = document.querySelectorAll('#journal .dd-folder > button[data-action="collapse"]');
    collapseButtons.forEach(btn => {
        if (btn.style.display !== "none") {
            btn.click();
        }
    });
}

function createExpandCollapseButtons() {
    const wrapper = document.createElement("div");
    wrapper.classList.add("folder-toggle-controls");

    const expandBtn = document.createElement("button");
    expandBtn.textContent = "Expand All";
    expandBtn.addEventListener("click", expandAllFolders);

    const collapseBtn = document.createElement("button");
    collapseBtn.textContent = "Collapse All";
    collapseBtn.addEventListener("click", collapseAllFolders);

    wrapper.appendChild(expandBtn);
    wrapper.appendChild(collapseBtn);

    return wrapper;
}

function addSearchBox() {
    waitForElement("#vm_journal_creation_controls", (creationControls) => {
        if (!document.getElementById("journalSearch")) {
            const searchBox = createSearchBox();
            const modeSwitch = createModeSwitch();
            const expandCollapse = createExpandCollapseButtons();

            const searchContainer = document.createElement("div");
            searchContainer.classList.add("journal-search-controls");
            searchContainer.appendChild(searchBox);
            searchContainer.appendChild(modeSwitch);

            const controlContainer = document.createElement("div");
            controlContainer.classList.add("journal-folder-controls");
            controlContainer.appendChild(expandCollapse);

            creationControls.parentNode.insertBefore(controlContainer, creationControls);
            creationControls.parentNode.insertBefore(searchContainer, creationControls);

            searchBox.addEventListener("keyup", filterEntries);

            toggleSearchMode(true);
        }
    });
}

function observeJournalTab() {
    waitForElement('li[title="Journal"] a[href="#journal"]', (journalTab) => {
        journalTab.addEventListener("click", addSearchBox);
    });
}

function observeDOMChanges() {
    const observer = new MutationObserver(() => addSearchBox());
    observer.observe(document.body, { childList: true, subtree: true });
}

let searchByFolder = false;

observeJournalTab();
observeDOMChanges();
addSearchBox();