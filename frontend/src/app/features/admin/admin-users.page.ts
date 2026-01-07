import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UsersService } from '../../core/services/users.service';
import { User } from '../../core/models/user.model';

@Component({
  standalone: true,
  selector: 'app-admin-users-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-users.page.html',
  styleUrl: './admin-users.page.scss'
})
export class AdminUsersPage implements OnInit {
  users = signal<User[]>([]);
  loading = signal(false);

  roles = ['CITOYEN', 'CONTRIBUTEUR', 'MODERATEUR', 'ADMIN'];

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.usersService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  changeRole(user: User, newRole: string) {
    this.usersService.updateUserRole(user.id, newRole).subscribe(() => {
      this.loadUsers();
    });
  }

  toggleActive(user: User) {
    const newStatus = !user.is_active;
    this.usersService.toggleUserActive(user.id, newStatus as boolean).subscribe(() => {
      this.loadUsers();
    });
  }
}
