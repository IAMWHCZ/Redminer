// Background script for the browser extension
console.log("Redminer background script loaded");

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log("Redminer extension installed");

  // Set default values in storage
  chrome.storage.sync.set(
    {
      enabled: true,
      settings: {},
    },
    () => {
      console.log("Default settings saved");
    },
  );
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  console.log("Message received:", message);

  // Handle different message types
  if (message.type === "GET_DATA") {
    // Example: Get data from storage
    chrome.storage.sync.get(["data"], (result) => {
      sendResponse({ data: result.data });
    });
    return true; // Indicates async response
  }

  if (message.type === "SET_DATA") {
    // Example: Set data in storage
    chrome.storage.sync.set({ data: message.data }, () => {
      sendResponse({ success: true });
    });
    return true; // Indicates async response
  }
});

// Example: Context menu setup
chrome.contextMenus.create({
  id: "redminer-menu",
  title: "Redminer Action",
  contexts: ["selection"],
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
chrome.contextMenus.onClicked.addListener((info, _tab) => {
  if (info.menuItemId === "redminer-menu") {
    console.log("Context menu clicked with selected text:", info.selectionText);
  }
});
