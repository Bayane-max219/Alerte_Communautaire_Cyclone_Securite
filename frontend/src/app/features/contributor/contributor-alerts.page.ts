import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AlertsService } from '../../core/services/alerts.service';
import { Alert } from '../../core/models/alert.model';

@Component({
  standalone: true,
  selector: 'app-contributor-alerts-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './contributor-alerts.page.html',
  styleUrl: './contributor-alerts.page.scss'
})
export class ContributorAlertsPage implements OnInit {
  alerts = signal<Alert[]>([]);
  loading = signal(false);

  constructor(private alertsService: AlertsService, private router: Router) {}

  ngOnInit(): void {
    this.loadMyAlerts();
  }

  loadMyAlerts() {
    this.loading.set(true);
    this.alertsService.getMyAlerts().subscribe({
      next: (alerts) => {
        this.alerts.set(alerts);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  editAlert(alert: Alert) {
    this.router.navigate(['/contributor/alerts', alert.id, 'edit'], {
      state: { alert }
    });
  }

  deleteAlert(alert: Alert) {
    const ok = window.confirm('Supprimer définitivement cette alerte ?');
    if (!ok) {
      return;
    }

    this.loading.set(true);
    this.alertsService.deleteAlert(alert.id).subscribe({
      next: () => {
        this.alerts.update((list) => list.filter((a) => a.id !== alert.id));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  validateAlert(alert: Alert) {
    if (alert.status !== 'EN_ATTENTE') {
      return;
    }

    const ok = window.confirm(
      "Valider cette alerte ? Elle deviendra visible dans les alertes publiques pour les citoyens."
    );
    if (!ok) {
      return;
    }

    this.loading.set(true);
    this.alertsService.validateAlert(alert.id).subscribe({
      next: (updatedAlert) => {
        this.alerts.update((list) => list.map((a) => (a.id === updatedAlert.id ? updatedAlert : a)));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}
