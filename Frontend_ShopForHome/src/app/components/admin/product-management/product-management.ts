import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagementComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  showForm = false;
  isEditing = false;
  selectedFile: File | null = null;

  form: any = {
    productId: null,
    name: '',
    description: '',
    price: 0,
    stock: 0,
    rating: 0,
    imageUrl: '',
    categoryId: 1
  };

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  getHeaders(): HttpHeaders {
    const user = JSON.parse(localStorage.getItem('currentUser')!);
    return new HttpHeaders({ 'Authorization': `Bearer ${user.token}` });
  }

  loadProducts() {
    this.http.get<any[]>(
      `${environment.apiUrl}/product`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.products = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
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

  openAddForm() {
    this.isEditing = false;
    this.form = {
      productId: null, name: '', description: '',
      price: 0, stock: 0, rating: 0,
      imageUrl: '', categoryId: 1
    };
    this.showForm = true;
  }

  openEditForm(product: any) {
    this.isEditing = true;
    this.form = { ...product, categoryId: product.categoryId };
    this.showForm = true;
  }

  cancelForm() {
    this.showForm = false;
  }

  saveProduct() {
    if (!this.form.name || !this.form.price) {
      alert('Name and Price are required');
      return;
    }
    const payload = {
      name: this.form.name,
      description: this.form.description,
      price: this.form.price,
      stock: this.form.stock,
      rating: this.form.rating,
      imageUrl: this.form.imageUrl,
      categoryId: this.form.categoryId
    };

    if (this.isEditing) {
      this.http.put(
        `${environment.apiUrl}/product/${this.form.productId}`,
        payload,
        { headers: this.getHeaders() }
      ).subscribe({
        next: () => {
          alert('Product updated!');
          this.showForm = false;
          this.loadProducts();
        },
        error: (err) => {
          console.error(err);
          alert('Error updating product');
        }
      });
    } else {
      this.http.post(
        `${environment.apiUrl}/product`,
        payload,
        { headers: this.getHeaders() }
      ).subscribe({
        next: () => {
          alert('Product added!');
          this.showForm = false;
          this.loadProducts();
        },
        error: (err) => {
          console.error(err);
          alert('Error adding product');
        }
      });
    }
  }

  deleteProduct(id: number) {
    if (!confirm('Delete this product?')) return;
    this.http.delete(
      `${environment.apiUrl}/product/${id}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.loadProducts(),
      error: () => alert('Could not delete')
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadCsv() {
    if (!this.selectedFile) {
      alert('Please select a CSV file first');
      return;
    }
    const formData = new FormData();
    formData.append('file', this.selectedFile);
    const user = JSON.parse(localStorage.getItem('currentUser')!);
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${user.token}`
    });
    this.http.post(
      `${environment.apiUrl}/product/upload-csv`,
      formData,
      { headers }
    ).subscribe({
      next: () => {
        alert('CSV uploaded successfully!');
        this.loadProducts();
      },
      error: () => alert('CSV upload failed')
    });
  }

  getImageUrl(imageUrl: string): string {
    if (!imageUrl) return 'assets/products/chair.png';
    if (imageUrl.startsWith('assets/')) return imageUrl;
    return 'assets/products/chair.png';
  }

  getCategoryName(categoryId: number): string {
    const cat = this.categories.find(
      c => c.categoryId === categoryId
    );
    return cat ? cat.name : 'Unknown';
  }
}