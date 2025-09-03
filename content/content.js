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
    searchBox.style.width = "95%";
    searchBox.style.padding = "5px";
    searchBox.style.margin = "5px auto";
    searchBox.style.display = "block";
    searchBox.style.border = "1px solid #ccc";
    searchBox.style.borderRadius = "4px";
    searchBox.style.fontSize = "14px";
    
    return searchBox;
}

function createModeSwitch() {
    const modeSwitchWrapper = document.createElement("div");
    modeSwitchWrapper.style.margin = "5px";

    const label = document.createElement("label");
    label.style.marginRight = "10px";

    const modeSwitch = document.createElement("input");
    modeSwitch.type = "checkbox";
    modeSwitch.id = "journalSearchModeSwitch";
    modeSwitch.style.marginRight = "5px";

    modeSwitch.addEventListener("change", () => toggleSearchMode(modeSwitch.checked));

    modeSwitchWrapper.appendChild(label);
    modeSwitchWrapper.appendChild(modeSwitch);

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
    wrapper.style.margin = "5px";
    wrapper.style.display = "flex";
    wrapper.style.gap = "5px";

    const expandBtn = document.createElement("button");
    expandBtn.textContent = "Expand All";
    expandBtn.style.padding = "3px 8px";
    expandBtn.style.fontSize = "12px";
    expandBtn.addEventListener("click", expandAllFolders);

    const collapseBtn = document.createElement("button");
    collapseBtn.textContent = "Collapse All";
    collapseBtn.style.padding = "3px 8px";
    collapseBtn.style.fontSize = "12px";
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
            searchContainer.style.display = "flex";
            searchContainer.style.alignItems = "center";
            searchContainer.appendChild(searchBox);
            searchContainer.appendChild(modeSwitch);

            const controlContainer = document.createElement("div");
            controlContainer.style.display = "flex";
            controlContainer.style.justifyContent = "flex-end";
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