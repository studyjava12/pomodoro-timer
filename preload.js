const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (opts) => ipcRenderer.invoke('show-notification', opts),
  closeWindow: () => ipcRenderer.send('close-window'),
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  setAlwaysOnTop: (flag) => ipcRenderer.send('set-always-on-top', flag),
});
