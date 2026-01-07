import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../config/api.config';
import { Alert } from '../../core/models/alert.model';

@Component({
  standalone: true,
  selector: 'app-moderation-alerts-page',
  imports: [CommonModule],
  templateUrl: './moderation-alerts.page.html',
  styleUrl: './moderation-alerts.page.scss'
})
export class ModerationAlertsPage implements OnInit {
  alerts = signal<Alert[]>([]);
  loading = signal(false);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPending();
  }

  loadPending() {
    this.loading.set(true);
    this.http.get<Alert[]>(`${API_BASE_URL}/moderation/alerts/pending`).subscribe({
      next: (alerts) => {
        this.alerts.set(alerts);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  review(alertId: number, decision: 'VALIDEE' | 'REJETEE') {
    const comment = '';
    this.http
      .post(`${API_BASE_URL}/moderation/alerts/${alertId}/review`, { decision, comment })
      .subscribe(() => {
        this.loadPending();
      });
  }
}
