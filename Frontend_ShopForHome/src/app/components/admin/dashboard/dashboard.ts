import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  stats: any = {
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    lowStockProducts: 0,
    totalRevenue: 0
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }
    const user = JSON.parse(userData);
    if (user.role !== 'Admin') {
      this.router.navigate(['/']);
      return;
    }
    this.loadDashboard();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(
      localStorage.getItem('currentUser')!);
    return new HttpHeaders({
      'Authorization': `Bearer ${user.token}`
    });
  }

  loadDashboard() {
    this.http.get<any>(
      `${environment.apiUrl}/admin/dashboard`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.stats = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}