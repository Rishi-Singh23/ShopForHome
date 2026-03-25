import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-user-management',
  standalone: false,
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(localStorage.getItem('currentUser')!);
    return new HttpHeaders({ 'Authorization': `Bearer ${user.token}` });
  }

  loadUsers() {
    this.http.get<any[]>(
      `${environment.apiUrl}/admin/users`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.users = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  toggleUser(userId: number) {
    this.http.put(
      `${environment.apiUrl}/admin/toggle-user/${userId}`,
      {},
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadUsers(),
      error: () => alert('Could not toggle user')
    });
  }

  deleteUser(userId: number) {
    if (!confirm('Delete this user?')) return;
    this.http.delete(
      `${environment.apiUrl}/admin/delete-user/${userId}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadUsers(),
      error: () => alert('Could not delete user')
    });
  }

  getInitials(name: string): string {
    if (!name) return 'U';
    return name.split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}