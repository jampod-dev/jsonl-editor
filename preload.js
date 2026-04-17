const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  openFile: () => ipcRenderer.invoke('open-file'),
  saveLine: (filePath, lineIndex, newJson) =>
    ipcRenderer.invoke('save-line', { filePath, lineIndex, newJson }),
});
