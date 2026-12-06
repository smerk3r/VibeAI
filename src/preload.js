const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("vibe", {
  loadSettings: () => ipcRenderer.invoke("settings:load"),
  saveSettings: value => ipcRenderer.invoke("settings:save", value),
  loadChats: () => ipcRenderer.invoke("chats:load"),
  saveChats: value => ipcRenderer.invoke("chats:save", value),
  pickFiles: () => ipcRenderer.invoke("files:pick"),
  send: value => ipcRenderer.invoke("ai:send", value),
  uninstall: () => ipcRenderer.invoke("app:uninstall"),
  launchUninstaller: () => ipcRenderer.invoke("app:launchUninstaller")
});
