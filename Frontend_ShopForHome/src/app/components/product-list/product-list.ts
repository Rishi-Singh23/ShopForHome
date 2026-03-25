import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  selectedCategory: any = '';
  minPrice = '';
  maxPrice = '';
  minRating = '';
  searchTerm = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.products = [];
    this.categories = [];
    this.selectedCategory = '';
    this.minPrice = '';
    this.maxPrice = '';
    this.minRating = '';
    this.searchTerm = '';

    this.route.queryParams.subscribe(params => {
      if (params['categoryId']) {
        this.selectedCategory = params['categoryId'];
      }
      if (params['searchTerm']) {
        this.searchTerm = params['searchTerm'];
      }
      this.loadCategories();
      this.loadProducts();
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

  loadCategories() {
    this.http.get<any[]>(
      `${environment.apiUrl}/search/categories`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.categories = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  loadProducts() {
    let url = `${environment.apiUrl}/product?`;
    if (this.selectedCategory)
      url += `categoryId=${this.selectedCategory}&`;
    if (this.minPrice)
      url += `minPrice=${this.minPrice}&`;
    if (this.maxPrice)
      url += `maxPrice=${this.maxPrice}&`;
    if (this.minRating)
      url += `minRating=${this.minRating}&`;
    if (this.searchTerm)
      url += `searchTerm=${this.searchTerm}&`;

    this.http.get<any[]>(url, {
      headers: this.getHeaders()
    }).subscribe({
      next: (data) => {
        this.products = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  filterByCategory(categoryId: any) {
    this.selectedCategory = categoryId;
    this.searchTerm = '';
    this.loadProducts();
  }

  searchByType(term: string) {
    this.searchTerm = term;
    this.selectedCategory = '';
    this.loadProducts();
  }

  applyFilters() {
    this.loadProducts();
  }

  clearFilters() {
    this.selectedCategory = '';
    this.minPrice = '';
    this.maxPrice = '';
    this.minRating = '';
    this.searchTerm = '';
    this.loadProducts();
  }

  getCategoryIcon(name: string): string {
    if (name === 'Furniture') return '🛋️';
    if (name === 'Home Décor') return '🖼️';
    if (name === 'Lighting') return '💡';
    return '🏠';
  }

  getActiveCategory(): string {
    if (this.searchTerm)
      return `Results for "${this.searchTerm}"`;
    if (!this.selectedCategory) return 'All Products';
    const cat = this.categories.find(
      c => c.categoryId == this.selectedCategory
    );
    return cat ? cat.name : 'All Products';
  }

  addToCart(product: any) {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }
    this.http.post(
      `${environment.apiUrl}/cart/add`,
      { productId: product.productId, quantity: 1 },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => alert('Added to cart!'),
      error: () => alert('Could not add to cart')
    });
  }

  addToWishlist(product: any) {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      this.router.navigate(['/login']);
      return;
    }
    this.http.post(
      `${environment.apiUrl}/wishlist/add/${product.productId}`,
      {},
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => alert('Added to wishlist!'),
      error: () => alert('Could not add to wishlist')
    });
  }

  viewProduct(id: number) {
    this.router.navigate(['/products', id]);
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