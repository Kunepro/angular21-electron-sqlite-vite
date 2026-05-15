import { contextBridge, ipcRenderer } from 'electron';

console.log('preload.js loaded');

contextBridge.exposeInMainWorld(
  'api', {
    openDevTools: () => ipcRenderer.invoke('dev-tools:toggle'),
    getSystemInfo: () => ipcRenderer.invoke('system-info:get'),
  }
);
