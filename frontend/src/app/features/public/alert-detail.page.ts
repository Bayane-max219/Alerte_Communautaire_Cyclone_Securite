import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { API_BASE_URL } from '../../config/api.config';
import { Alert } from '../../core/models/alert.model';

@Component({
  standalone: true,
  selector: 'app-alert-detail-page',
  imports: [CommonModule],
  templateUrl: './alert-detail.page.html',
  styleUrl: './alert-detail.page.scss'
})
export class AlertDetailPage implements OnInit {
  alert = signal<Alert | null>(null);
  loading = signal(false);

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loading.set(true);
      this.http.get<Alert>(`${API_BASE_URL}/alerts/${id}`).subscribe({
        next: (a) => {
          this.alert.set(a);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
    }
  }
}
