const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs');
const path = require('path');

let mainWindow;

app.whenReady().then(() => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icons', 'icons', 'png', '256x256.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  mainWindow.loadFile('index.html');
});

app.on('window-all-closed', () => app.quit());

ipcMain.handle('open-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'JSONL Files', extensions: ['jsonl'] }],
  });
  if (result.canceled) return null;
  const filePath = result.filePaths[0];
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(l => l.trim() !== '');
  return { filePath, lines };
});

ipcMain.handle('open-file-path', async (_event, filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(l => l.trim() !== '');
  return { filePath, lines };
});

ipcMain.handle('save-line', async (_event, { filePath, lineIndex, newJson }) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  // Rebuild: filter empty lines, replace the target, then rejoin
  const nonEmpty = lines.filter(l => l.trim() !== '');
  nonEmpty[lineIndex] = newJson;
  fs.writeFileSync(filePath, nonEmpty.join('\n') + '\n', 'utf-8');
  return true;
});
