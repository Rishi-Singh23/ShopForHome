import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-reports',
  standalone: false,
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class ReportsComponent implements OnInit {
  fromDate = '';
  toDate = '';
  report: any = null;
  lowStockProducts: any[] = [];
  totalRevenue = 0;
  totalOrders = 0;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(),
      today.getMonth(), 1);
    this.toDate = today.toISOString().split('T')[0];
    this.fromDate = firstDay.toISOString().split('T')[0];
    this.loadReport();
    this.loadLowStock();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(localStorage.getItem('currentUser')!);
    return new HttpHeaders({ 'Authorization': `Bearer ${user.token}` });
  }

  loadReport() {
    this.http.get<any>(
      `${environment.apiUrl}/report/sales?from=${this.fromDate}&to=${this.toDate}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.report = data;
        this.totalRevenue = data?.totalRevenue || 0;
        this.totalOrders = data?.orders?.length || 0;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  loadLowStock() {
    this.http.get<any[]>(
      `${environment.apiUrl}/report/low-stock`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.lowStockProducts = data || [];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  generateReport() {
    this.loadReport();
  }
}