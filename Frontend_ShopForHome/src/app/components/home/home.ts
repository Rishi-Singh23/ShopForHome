import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  categories: any[] = [];
  featuredProducts: any[] = [];
  userName = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      this.userName = user.fullName;
    }
    this.loadCategories();
    this.loadFeaturedProducts();
  }

  loadCategories() {
    this.http.get<any[]>(
      `${environment.apiUrl}/search/categories`
    ).subscribe({
      next: (data) => {
        this.categories = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  loadFeaturedProducts() {
    this.http.get<any[]>(
      `${environment.apiUrl}/product`
    ).subscribe({
      next: (data) => {
        this.featuredProducts = [...data.slice(0, 4)];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  browseCategory(categoryId: number) {
    if (categoryId === 0) {
      this.router.navigate(['/products']);
    } else {
      this.router.navigate(['/products'],
        { queryParams: { categoryId } });
    }
  }

 browseProductType(searchTerm: string) {
  this.router.navigate(['/products'],
    { queryParams: { searchTerm } });
}

  viewProduct(id: number) {
    this.router.navigate(['/products', id]);
  }

  getStars(rating: number): string {
    return '★'.repeat(Math.floor(rating)) +
           '☆'.repeat(5 - Math.floor(rating));
  }

  getCategoryIcon(name: string): string {
    if (name === 'Furniture') return '🛋️';
    if (name === 'Home Décor') return '🖼️';
    if (name === 'Lighting') return '💡';
    return '🏠';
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