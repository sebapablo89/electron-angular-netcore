const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    version: process.versions.electron,
    waitForServer: () => ipcRenderer.invoke('server:ready')
});