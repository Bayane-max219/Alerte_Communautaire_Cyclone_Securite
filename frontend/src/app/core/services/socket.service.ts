import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

import { API_BASE_URL } from '../../config/api.config';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket?: Socket;

  connect() {
    if (!this.socket) {
      const base = API_BASE_URL.replace(/\/_?api$/, '');
      this.socket = io(base);
    }
  }

  joinZone(zoneId: number) {
    this.socket?.emit('join_zone', zoneId);
  }

  leaveZone(zoneId: number) {
    this.socket?.emit('leave_zone', zoneId);
  }

  onAlertCreated(handler: (payload: any) => void) {
    this.socket?.on('alert_created', handler);
  }

  onAlertValidated(handler: (payload: any) => void) {
    this.socket?.on('alert_validated', handler);
  }
}
