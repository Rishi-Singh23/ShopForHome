import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total: number = 0;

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
    this.cartItems = [];
    this.loadCart();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(
      localStorage.getItem('currentUser')!);
    return new HttpHeaders({
      'Authorization': `Bearer ${user.token}`
    });
  }

  loadCart() {
    this.http.get<any>(
      `${environment.apiUrl}/cart`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.cartItems = data?.cartItems || [];
        this.calculateTotal();
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  calculateTotal() {
    this.total = this.cartItems.reduce(
      (sum, item) =>
        sum + (item.unitPrice * item.quantity), 0
    );
  }

  updateQuantity(cartItemId: number, quantity: number) {
    if (quantity < 1) {
      this.removeItem(cartItemId);
      return;
    }
    this.http.put(
      `${environment.apiUrl}/cart/update`,
      { cartItemId, quantity },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadCart(),
      error: () => alert('Could not update')
    });
  }

  removeItem(cartItemId: number) {
    this.http.delete(
      `${environment.apiUrl}/cart/remove/${cartItemId}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadCart(),
      error: () => alert('Could not remove')
    });
  }

getImageUrl(imageUrl: string): string {
  if (!imageUrl) return 'assets/products/chair.png';
  if (imageUrl.startsWith('http')) return imageUrl;
  if (imageUrl.startsWith('assets/')) return imageUrl;
  if (imageUrl.includes('dining') ||
      imageUrl.includes('table'))
    return 'assets/products/table.png';
  if (imageUrl.includes('pendant') ||
      imageUrl.includes('light') ||
      imageUrl.includes('lamp'))
    return 'assets/products/lamp.png';
  if (imageUrl.includes('sofa'))
    return 'assets/products/sofa.png';
  if (imageUrl.includes('chair'))
    return 'assets/products/chair.png';
  return 'assets/products/chair.png';
}
}