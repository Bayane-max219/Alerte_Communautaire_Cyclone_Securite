import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AlertsService } from '../../core/services/alerts.service';
import { ZonesService } from '../../core/services/zones.service';
import { SocketService } from '../../core/services/socket.service';
import { Alert } from '../../core/models/alert.model';
import { Zone } from '../../core/models/zone.model';

@Component({
  standalone: true,
  selector: 'app-public-alerts-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './public-alerts.page.html',
  styleUrl: './public-alerts.page.scss'
})
export class PublicAlertsPage implements OnInit {
  alerts = signal<Alert[]>([]);
  zones = signal<Zone[]>([]);
  loading = signal(false);

  selectedZoneId: number | null = null;
  selectedType: string | null = null;
  selectedLevel: string | null = null;

  constructor(
    private alertsService: AlertsService,
    private zonesService: ZonesService,
    private socketService: SocketService
  ) {}

  ngOnInit(): void {
    this.socketService.connect();
    this.loadZones();
    this.loadAlerts();

    this.socketService.onAlertCreated((alert: Alert) => {
      this.alerts.update((list) => [alert, ...list]);
    });

    this.socketService.onAlertValidated((alert: Alert) => {
      this.alerts.update((list) => {
        const existingIndex = list.findIndex((a) => a.id === alert.id);
        if (existingIndex >= 0) {
          const copy = [...list];
          copy[existingIndex] = alert;
          return copy;
        }
        return [alert, ...list];
      });
    });
  }

  loadZones() {
    this.zonesService.getPublicZones().subscribe((zones) => {
      this.zones.set(zones);
    });
  }

  loadAlerts() {
    this.loading.set(true);
    this.alertsService
      .getPublicAlerts({
        type: this.selectedType || undefined,
        level: this.selectedLevel || undefined,
        zone_id: this.selectedZoneId
      })
      .subscribe({
        next: (alerts) => {
          this.alerts.set(alerts);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  onFiltersChange() {
    this.loadAlerts();
  }
}
