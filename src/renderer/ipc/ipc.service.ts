import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DtoSystemInfo } from '@shared/src/system-info';

@Injectable({
  providedIn: 'root',
})
export class IpcService {
  openDevTools() {
    void window.api.openDevTools();
  }
  
  getSystemInfoAsync(): Observable<DtoSystemInfo> {
    return new Observable(subscriber => {
      window.api.getSystemInfo()
        .then((systemInfoPayload) => {
          const systemInfo: DtoSystemInfo = DtoSystemInfo.deserialize(systemInfoPayload);
          subscriber.next(systemInfo);
          subscriber.complete();
        })
        .catch((error: unknown) => {
          subscriber.error(error);
        });
    });
  }
}
