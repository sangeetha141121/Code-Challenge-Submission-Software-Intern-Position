import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  userService = inject(UserService);
  auth = inject(AuthService);
  users: any[] = [];
  loading = false;
  editingUserId: string | null = null;
  editModel: { name?: string; role?: string } = {};

  ngOnInit(): void {
    this.fetch();
    this.userService.refresh$.subscribe((delay) => this.fetch(delay));
  }

  fetch(delay?: number) {
    this.loading = true;
    this.userService.getUsers(delay).subscribe({
      next: (u) => {
        this.users = u;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  canEdit() {
    return this.auth.currentUser?.role === 'admin';
  }

  editUser(u: any) {
    this.editingUserId = u._id || u.id || null;
    this.editModel = { name: u.name, role: u.role };
  }

  cancelEdit() {
    this.editingUserId = null;
    this.editModel = {};
  }

  saveEdit(u: any) {
    const id = u._id || u.id;
    const payload: any = { name: this.editModel.name, role: this.editModel.role };
    this.userService.updateUser(id, payload).subscribe({
      next: (updated) => {
        // update local list
        const idx = this.users.findIndex((x) => (x._id || x.id) === id);
        if (idx > -1) this.users[idx] = { ...this.users[idx], ...updated };
        this.cancelEdit();
      },
      error: () => alert('Failed to update user')
    });
  }

  deleteUser(u: any) {
    const id = u._id || u.id;
    if (!confirm(`Delete user ${u.userId || u.name}?`)) return;
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.users = this.users.filter((x) => (x._id || x.id) !== id);
      },
      error: () => alert('Failed to delete user')
    });
  }
}
