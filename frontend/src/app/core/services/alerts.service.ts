import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../config/api.config';
import { Alert } from '../models/alert.model';

@Injectable({ providedIn: 'root' })
export class AlertsService {
  constructor(private http: HttpClient) {}

  getPublicAlerts(filters?: { type?: string; level?: string; zone_id?: number | null }): Observable<Alert[]> {
    let params = new HttpParams();
    if (filters?.type) params = params.set('type', filters.type);
    if (filters?.level) params = params.set('level', filters.level);
    if (filters?.zone_id) params = params.set('zone_id', filters.zone_id.toString());

    return this.http.get<Alert[]>(`${API_BASE_URL}/alerts`, { params });
  }

  getAlert(id: number): Observable<Alert> {
    return this.http.get<Alert>(`${API_BASE_URL}/alerts/${id}`);
  }

  getMyAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${API_BASE_URL}/alerts/me`);
  }

  createAlert(payload: { type: string; level: string; zone_id: number; description: string }): Observable<Alert> {
    return this.http.post<Alert>(`${API_BASE_URL}/alerts`, payload);
  }

  updateAlert(alertId: number, payload: { type: string; level: string; zone_id: number; description: string }): Observable<Alert> {
    return this.http.patch<Alert>(`${API_BASE_URL}/alerts/${alertId}`, payload);
  }

  deleteAlert(alertId: number): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/alerts/${alertId}`);
  }

  validateAlert(alertId: number): Observable<Alert> {
    return this.http.post<Alert>(`${API_BASE_URL}/alerts/${alertId}/validate`, {});
  }
}
