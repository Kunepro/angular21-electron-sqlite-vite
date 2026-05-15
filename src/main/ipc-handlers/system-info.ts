import { ipcMain } from "electron";
import * as os from "os";
import { DtoSystemInfo } from "../../types/src/system-info";

export function registerSystemInfoHandlers() {
	ipcMain.handle(
		"system-info:get",
		() => {
			const systemInfo       = new DtoSystemInfo();
			systemInfo.Arch        = os.arch();
			systemInfo.Hostname    = os.hostname();
			systemInfo.Platform    = os.platform();
			systemInfo.Release     = os.release();
			
			return systemInfo.serialize();
		},
	);
}
