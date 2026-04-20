const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('api', {
  openFile: () => ipcRenderer.invoke('open-file'),
  openFilePath: (filePath) => ipcRenderer.invoke('open-file-path', filePath),
  getPathForFile: (file) => webUtils.getPathForFile(file),
  saveLine: (filePath, lineIndex, newJson) =>
    ipcRenderer.invoke('save-line', { filePath, lineIndex, newJson }),
});
