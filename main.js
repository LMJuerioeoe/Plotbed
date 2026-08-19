const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1000,
    minHeight: 700,
    backgroundColor: '#1c1b19',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // --- Web Serial support ---
  // Electron's Chromium engine supports navigator.serial in the renderer,
  // but (unlike Chrome) the main process has to answer the port-picker and
  // permission prompts itself — there's no built-in UI for it.
  const ses = mainWindow.webContents.session;

  ses.on('select-serial-port', (event, portList, webContents, callback) => {
    event.preventDefault();
    if (portList.length === 0) {
      callback('');
      return;
    }
    // With one device plugged in this "just works". With several plugged in
    // at once it picks the first — swap this for a real chooser dialog if
    // you regularly juggle multiple serial devices.
    callback(portList[0].portId);
  });

  ses.setPermissionCheckHandler((_wc, permission) => permission === 'serial');
  ses.setDevicePermissionHandler((details) => details.deviceType === 'serial');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
