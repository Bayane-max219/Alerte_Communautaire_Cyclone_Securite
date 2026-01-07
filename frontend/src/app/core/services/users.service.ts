import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../config/api.config';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${API_BASE_URL}/admin/users`);
  }

  updateUserRole(userId: number, role: string): Observable<void> {
    return this.http.patch<void>(`${API_BASE_URL}/admin/users/${userId}/role`, { role });
  }

  toggleUserActive(userId: number, isActive: boolean): Observable<void> {
    return this.http.patch<void>(`${API_BASE_URL}/admin/users/${userId}/status`, {
      is_active: isActive
    });
  }
}
