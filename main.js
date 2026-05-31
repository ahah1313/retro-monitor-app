const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const SAVE_PATH = path.join(app.getPath('userData'), 'memo.txt');
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 310,
    height: 208,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  win.loadFile('index.html');
  win.setAlwaysOnTop(true, 'floating');
  win.setVisibleOnAllWorkspaces(true);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

ipcMain.handle('save-memo', (_, text) => { fs.writeFileSync(SAVE_PATH, text, 'utf-8'); });
ipcMain.handle('load-memo', () => { try { return fs.readFileSync(SAVE_PATH, 'utf-8'); } catch { return ''; } });
ipcMain.on('close-window', () => win && win.close());
