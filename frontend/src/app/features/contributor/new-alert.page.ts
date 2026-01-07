import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AlertsService } from '../../core/services/alerts.service';
import { ZonesService } from '../../core/services/zones.service';
import { Zone } from '../../core/models/zone.model';

@Component({
  standalone: true,
  selector: 'app-new-alert-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './new-alert.page.html',
  styleUrl: './new-alert.page.scss'
})
export class NewAlertPage implements OnInit {
  zones: Zone[] = [];
  type = 'CYCLONE';
  level = 'INFORMATION';
  zone_id: number | null = null;
  description = '';
  loading = false;
  error: string | null = null;
  alertId: number | null = null;
  isEdit = false;

  constructor(
    private alertsService: AlertsService,
    private zonesService: ZonesService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.zonesService.getPublicZones().subscribe((zones) => {
      this.zones = zones;
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.alertId = Number(idParam);
      this.isEdit = true;
      // Pré-remplir d'abord depuis le state de navigation (si disponible)
      const navState: any = this.router.getCurrentNavigation()?.extras.state || history.state;
      const stateAlert = navState?.alert;

      if (stateAlert) {
        this.type = stateAlert.type;
        this.level = stateAlert.level;
        this.zone_id = stateAlert.zone_id;
        this.description = stateAlert.description;
      }

      // Puis rafraîchir depuis l'API (optionnel mais plus fiable)
      this.loading = true;
      this.alertsService.getAlert(this.alertId).subscribe({
        next: (alert) => {
          this.type = alert.type;
          this.level = alert.level;
          this.zone_id = alert.zone_id;
          this.description = alert.description;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          if (!stateAlert) {
            this.error = "Impossible de charger l'alerte à modifier.";
          }
        }
      });
    }
  }

  onSubmit() {
    if (!this.zone_id) {
      this.error = 'Veuillez choisir une zone.';
      return;
    }

    this.loading = true;
    this.error = null;

    const payload = {
      type: this.type,
      level: this.level,
      zone_id: this.zone_id,
      description: this.description
    };

    const request$ = this.alertId !== null
      ? this.alertsService.updateAlert(this.alertId, payload)
      : this.alertsService.createAlert(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/contributor/alerts');
      },
      error: (err) => {
        this.loading = false;
        this.error =
          err?.error?.message ||
          (this.alertId !== null
            ? "Erreur lors de la mise à jour de l'alerte"
            : "Erreur lors de la création de l'alerte");
      }
    });
  }
}
