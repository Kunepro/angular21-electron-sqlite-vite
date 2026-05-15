interface ElectronBridgeApi {
  openDevTools: () => Promise<void>;
  getSystemInfo: () => Promise<string>;
}

declare global {
  interface Window {
    api: ElectronBridgeApi;
  }
}

export {};
