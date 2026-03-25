import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-wishlist',
  standalone: false,
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class WishlistComponent implements OnInit {
  wishlistItems: any[] = [];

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
    this.wishlistItems = [];
    this.loadWishlist();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(
      localStorage.getItem('currentUser')!);
    return new HttpHeaders({
      'Authorization': `Bearer ${user.token}`
    });
  }

  loadWishlist() {
    this.http.get<any>(
      `${environment.apiUrl}/wishlist`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.wishlistItems = data?.wishlistItems || [];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  removeFromWishlist(wishlistItemId: number) {
    this.http.delete(
      `${environment.apiUrl}/wishlist/remove/${wishlistItemId}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadWishlist(),
      error: () => alert('Could not remove')
    });
  }

  addToCart(productId: number) {
    this.http.post(
      `${environment.apiUrl}/cart/add`,
      { productId, quantity: 1 },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => alert('Added to cart!'),
      error: () => alert('Could not add to cart')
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