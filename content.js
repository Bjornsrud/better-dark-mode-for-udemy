function setDarkMode(enabled) {
    document.documentElement.classList.toggle("udemy-dark-mode", enabled);
}

chrome.storage.local.get({ enabled: true }).then(({ enabled }) => {
    setDarkMode(enabled);
});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.enabled) {
        setDarkMode(changes.enabled.newValue);
    }
});