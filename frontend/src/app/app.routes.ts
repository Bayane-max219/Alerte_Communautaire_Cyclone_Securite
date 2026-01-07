import { Routes } from '@angular/router';

import { PublicAlertsPage } from './features/public/public-alerts.page';
import { AlertDetailPage } from './features/public/alert-detail.page';
import { LoginPage } from './features/auth/login.page';
import { RegisterPage } from './features/auth/register.page';
import { ContributorAlertsPage } from './features/contributor/contributor-alerts.page';
import { NewAlertPage } from './features/contributor/new-alert.page';
import { ModerationAlertsPage } from './features/moderator/moderation-alerts.page';
import { AdminUsersPage } from './features/admin/admin-users.page';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', component: PublicAlertsPage },
  { path: 'alerts/:id', component: AlertDetailPage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  {
    path: 'contributor',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['CONTRIBUTEUR', 'MODERATEUR', 'ADMIN'] },
    children: [
      { path: '', redirectTo: 'alerts', pathMatch: 'full' },
      { path: 'alerts', component: ContributorAlertsPage },
      { path: 'alerts/new', component: NewAlertPage },
      { path: 'alerts/:id/edit', component: NewAlertPage }
    ]
  },
  {
    path: 'moderator',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['MODERATEUR', 'ADMIN'] },
    children: [
      { path: '', component: ModerationAlertsPage }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    children: [
      { path: '', component: AdminUsersPage }
    ]
  },
  { path: '**', redirectTo: '' }
];
