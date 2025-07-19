const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Database operations
  addGuest: (guest) => ipcRenderer.invoke('add-guest', guest),
  getGuests: () => ipcRenderer.invoke('get-guests'),
  updateGuestStatus: (id, status) => ipcRenderer.invoke('update-guest-status', id, status),
  deleteGuest: (id) => ipcRenderer.invoke('delete-guest', id),
  
  // Firebase operations
  syncToFirebase: (guest) => ipcRenderer.invoke('sync-to-firebase', guest),
  syncFromFirebase: () => ipcRenderer.invoke('sync-from-firebase'),
  
  // App info
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
}); 