import {
	BrowserWindow,
	ipcMain,
} from "electron";

export function registerDevToolsHandlers() {
	ipcMain.handle(
		"dev-tools:toggle",
		(event) => {
			const senderWindow = BrowserWindow.fromWebContents(event.sender);
			
			if (senderWindow) {
				senderWindow.webContents.toggleDevTools();
			}
		},
	);
}
