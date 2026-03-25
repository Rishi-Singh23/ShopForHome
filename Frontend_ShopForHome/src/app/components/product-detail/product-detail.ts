import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  quantity: number = 1;
  activeImage: string = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loadProduct(id);
    });
  }

  getHeaders(): HttpHeaders {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      return new HttpHeaders({
        'Authorization': `Bearer ${user.token}`
      });
    }
    return new HttpHeaders();
  }

  loadProduct(id: number) {
    this.http.get<any>(
      `${environment.apiUrl}/product/${id}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.product = data;
        this.activeImage = this.getImageUrl(data.imageUrl);
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  addToCart() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }
    this.http.post(
      `${environment.apiUrl}/cart/add`,
      { productId: this.product.productId,
        quantity: this.quantity },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => alert('Added to cart!'),
      error: () => alert('Could not add to cart')
    });
  }

  addToWishlist() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }
    this.http.post(
      `${environment.apiUrl}/wishlist/add/${this.product.productId}`,
      {},
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => alert('Added to wishlist!'),
      error: () => alert('Could not add to wishlist')
    });
  }

  increaseQty() {
    if (this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  getStars(rating: number): string {
    return '★'.repeat(Math.floor(rating)) +
           '☆'.repeat(5 - Math.floor(rating));
  }

  getImageUrl(imageUrl: string): string {
    if (!imageUrl) return 'assets/products/chair.png';
    if (imageUrl.startsWith('http')) return imageUrl;
    if (imageUrl.startsWith('assets/')) return imageUrl;
    if (imageUrl.includes('dining') ||
        imageUrl.includes('table'))
      return 'assets/products/table.png';
    if (imageUrl.includes('light') ||
        imageUrl.includes('lamp'))
      return 'assets/products/lamp.png';
    if (imageUrl.includes('sofa'))
      return 'assets/products/sofa.png';
    if (imageUrl.includes('chair'))
      return 'assets/products/chair.png';
    return 'assets/products/chair.png';
  }

  goBack() {
    this.router.navigate(['/products']);
  }
}