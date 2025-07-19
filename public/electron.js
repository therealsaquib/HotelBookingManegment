const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

// Import our services
const Database = require('./database');
const FirebaseService = require('./firebase');

let mainWindow;
let database;
let firebaseService;

function createWindow() {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'favicon.ico')
  });

  // Load the app
  mainWindow.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, '../build/index.html')}`
  );

  // Open the DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Emitted when the window is closed.
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Initialize services
async function initializeServices() {
  try {
    // Initialize database
    database = new Database();
    await database.initialize();

    // Initialize Firebase
    firebaseService = new FirebaseService();
    firebaseService.initialize();

    console.log('All services initialized successfully');
  } catch (error) {
    console.error('Error initializing services:', error);
  }
}

// IPC Handlers
ipcMain.handle('add-guest', async (event, guest) => {
  try {
    // Add to SQLite
    const sqliteResult = await database.addGuest(guest);
    
    if (sqliteResult.success) {
      // Add to Firebase if available
      if (firebaseService.isInitialized()) {
        const firebaseResult = await firebaseService.addGuest(guest);
        if (firebaseResult.success) {
          // Update SQLite with Firebase ID
          await database.updateFirebaseId(sqliteResult.id, firebaseResult.id);
        }
      }
      
      return sqliteResult;
    }
    
    return sqliteResult;
  } catch (error) {
    console.error('Error in add-guest handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-guests', async () => {
  try {
    const result = await database.getGuests();
    return result;
  } catch (error) {
    console.error('Error in get-guests handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('update-guest-status', async (event, id, status) => {
  try {
    // Update SQLite
    const sqliteResult = await database.updateGuestStatus(id, status);
    
    if (sqliteResult.success && firebaseService.isInitialized()) {
      // Get guest to find Firebase ID
      const guestsResult = await database.getGuests();
      if (guestsResult.success) {
        const guest = guestsResult.guests.find(g => g.id === id);
        if (guest && guest.firebaseId) {
          await firebaseService.updateGuest(guest.firebaseId, { status });
        }
      }
    }
    
    return sqliteResult;
  } catch (error) {
    console.error('Error in update-guest-status handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('delete-guest', async (event, id) => {
  try {
    // Get guest to find Firebase ID before deletion
    const guestsResult = await database.getGuests();
    let firebaseId = null;
    
    if (guestsResult.success) {
      const guest = guestsResult.guests.find(g => g.id === id);
      firebaseId = guest ? guest.firebaseId : null;
    }
    
    // Delete from SQLite
    const sqliteResult = await database.deleteGuest(id);
    
    // Delete from Firebase if available
    if (sqliteResult.success && firebaseId && firebaseService.isInitialized()) {
      await firebaseService.deleteGuest(firebaseId);
    }
    
    return sqliteResult;
  } catch (error) {
    console.error('Error in delete-guest handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('sync-to-firebase', async (event, guest) => {
  try {
    if (firebaseService.isInitialized()) {
      const result = await firebaseService.addGuest(guest);
      return result;
    }
    return { success: false, error: 'Firebase not available' };
  } catch (error) {
    console.error('Error in sync-to-firebase handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('sync-from-firebase', async () => {
  try {
    if (firebaseService.isInitialized()) {
      const result = await firebaseService.getGuests();
      return result;
    }
    return { success: false, error: 'Firebase not available' };
  } catch (error) {
    console.error('Error in sync-from-firebase handler:', error);
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.whenReady().then(async () => {
  await initializeServices();
  createWindow();
});

// Quit when all windows are closed.
app.on('window-all-closed', async () => {
  // On macOS it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    if (database) {
      await database.close();
    }
    app.quit();
  }
});

app.on('activate', () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Clean up on app quit
app.on('before-quit', async () => {
  if (database) {
    await database.close();
  }
}); 