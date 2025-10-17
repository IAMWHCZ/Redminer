// Content script for the browser extension
console.log("Redminer content script loaded");

// Function to inject custom styles
function injectStyles() {
  const style = document.createElement("style");
  style.textContent = `
    .redminer-highlight {
      background-color: rgba(255, 65, 54, 0.2);
      border: 1px solid #FF4136;
      border-radius: 2px;
      padding: 0 2px;
    }
  `;
  document.head.appendChild(style);
}

// Function to create and inject a floating panel
function createFloatingPanel() {
  const panel = document.createElement("div");
  panel.id = "redminer-panel";
  panel.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    width: 300px;
    background: white;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    z-index: 9999;
    padding: 10px;
    font-family: Arial, sans-serif;
    display: none;
  `;

  const title = document.createElement("h3");
  title.textContent = "Redminer";
  title.style.marginTop = "0";

  const content = document.createElement("div");
  content.id = "redminer-panel-content";

  const closeButton = document.createElement("button");
  closeButton.textContent = "Close";
  closeButton.style.cssText = `
    background: #FF4136;
    color: white;
    border: none;
    border-radius: 3px;
    padding: 5px 10px;
    cursor: pointer;
    margin-top: 10px;
  `;
  closeButton.addEventListener("click", () => {
    panel.style.display = "none";
  });

  panel.appendChild(title);
  panel.appendChild(content);
  panel.appendChild(closeButton);
  document.body.appendChild(panel);

  return panel;
}

// Function to send a message to the background script
// function sendMessageToBackground(type: string, data?: any) {
//   chrome.runtime.sendMessage({ type, data }, (response) => {
//     if (chrome.runtime.lastError) {
//       console.error('Error sending message:', chrome.runtime.lastError);
//     } else {
//       console.log('Response from background:', response);
//     }
//   });
// }

// Initialize the content script
function init() {
  injectStyles();
  const panel = createFloatingPanel();

  // Example: Listen for messages from the background script
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  chrome.runtime.onMessage.addListener((message, _sender, _sendResponse) => {
    console.log("Message received in content script:", message);

    if (message.type === "TOGGLE_PANEL") {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    }

    if (message.type === "UPDATE_PANEL_CONTENT") {
      const content = document.getElementById("redminer-panel-content");
      if (content) {
        content.innerHTML = message.content;
      }
    }
  });

  // Example: Add a keyboard shortcut to toggle the panel
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === "R") {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    }
  });
}

// Run the initialization
init();
