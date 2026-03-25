import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  phone = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  register() {
    if (!this.fullName || !this.email || !this.password) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }
    if (this.password.length < 6) {
      this.errorMessage =
        'Password must be at least 6 characters';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.http.post<any>(
      `${environment.apiUrl}/account/register`,
      {
        fullName: this.fullName,
        email: this.email,
        password: this.password,
        phone: this.phone
      }
    ).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage =
          'Registration successful! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err.error?.message || 'Registration failed';
      }
    });
  }
}