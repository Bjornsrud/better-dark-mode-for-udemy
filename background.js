async function updateBadge(enabled) {
    await chrome.action.setBadgeText({
        text: enabled ? "ON" : "OFF"
    });

    await chrome.action.setBadgeBackgroundColor({
        color: enabled ? "#267940" : "#777777"
    });
}

async function initialize() {
    const { enabled } = await chrome.storage.local.get({
        enabled: true
    });

    await updateBadge(enabled);
}

chrome.runtime.onInstalled.addListener(initialize);
chrome.runtime.onStartup.addListener(initialize);

chrome.action.onClicked.addListener(async () => {
    const { enabled } = await chrome.storage.local.get({
        enabled: true
    });

    await chrome.storage.local.set({
        enabled: !enabled
    });

    await updateBadge(!enabled);
});