import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

import { API_BASE_URL, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '../../config/api.config';
import { User } from '../models/user.model';

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = computed(() => this.currentUserSignal());

  constructor(private http: HttpClient) {
    this.restoreFromStorage();
  }

  private restoreFromStorage() {
    const rawUser = localStorage.getItem('current_user');
    if (rawUser) {
      try {
        const user: User = JSON.parse(rawUser);
        this.currentUserSignal.set(user);
      } catch {
        this.currentUserSignal.set(null);
      }
    }
  }

  private persistUser(user: User) {
    this.currentUserSignal.set(user);
    localStorage.setItem('current_user', JSON.stringify(user));
  }

  private persistTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }

  logout() {
    this.currentUserSignal.set(null);
    localStorage.removeItem('current_user');
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSignal();
  }

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${API_BASE_URL}/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          this.persistUser(res.user);
          this.persistTokens(res.accessToken, res.refreshToken);
        })
      );
  }

  register(name: string, email: string, password: string, role: 'CITOYEN' | 'CONTRIBUTEUR') {
    return this.http
      .post<AuthResponse>(`${API_BASE_URL}/auth/register`, { name, email, password, role })
      .pipe(
        tap((res) => {
          this.persistUser(res.user);
          this.persistTokens(res.accessToken, res.refreshToken);
        })
      );
  }
}
