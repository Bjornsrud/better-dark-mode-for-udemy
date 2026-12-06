async function updateAction(enabled) {
    const state = enabled ? "on" : "off";

    await Promise.all([
        chrome.action.setBadgeText({ text: "" }),
        chrome.action.setIcon({
            path: {
                16: `icons/action-${state}-16.png`,
                32: `icons/action-${state}-32.png`
            }
        }),
        chrome.action.setTitle({
            title: `Better Dark Mode for Udemy (${state})`
        })
    ]);
}

async function initialize() {
    const { enabled } = await chrome.storage.local.get({ enabled: true });
    await updateAction(enabled);
}

chrome.runtime.onInstalled.addListener(initialize);
chrome.runtime.onStartup.addListener(initialize);

chrome.action.onClicked.addListener(async () => {
    const { enabled } = await chrome.storage.local.get({ enabled: true });
    await chrome.storage.local.set({ enabled: !enabled });
    await updateAction(!enabled);
});
