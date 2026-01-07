import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../config/api.config';
import { Zone } from '../models/zone.model';

@Injectable({ providedIn: 'root' })
export class ZonesService {
  constructor(private http: HttpClient) {}

  getPublicZones(): Observable<Zone[]> {
    return this.http.get<Zone[]>(`${API_BASE_URL}/zones`);
  }
}
