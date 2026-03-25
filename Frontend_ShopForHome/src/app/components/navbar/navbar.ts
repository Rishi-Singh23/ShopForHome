import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;
  userName = '';
  menuOpen = false;
  searchTerm = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkAuth();
    });
    this.checkAuth();
  }

  checkAuth() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      this.isLoggedIn = true;
      this.userName = user.fullName;
      this.isAdmin = user.role === 'Admin';
    } else {
      this.isLoggedIn = false;
      this.userName = '';
      this.isAdmin = false;
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  search() {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/products'], {
        queryParams: { searchTerm: this.searchTerm }
      });
      this.searchTerm = '';
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '/login';
  }
}