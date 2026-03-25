import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(private http: HttpClient) {}

  login() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.http.post<any>(
      `${environment.apiUrl}/account/login`,
      { email: this.email, password: this.password }
    ).subscribe({
      next: (response) => {
        localStorage.setItem('currentUser',
          JSON.stringify(response));
        this.isLoading = false;
        if (response.role === 'Admin') {
          window.location.href = '/admin';
        } else {
          window.location.href = '/home';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err.error?.message || 'Invalid email or password';
      }
    });
  }
}