import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductDetailComponent } from './components/product-detail/product-detail';
import { CartComponent } from './components/cart/cart';
import { WishlistComponent } from './components/wishlist/wishlist';
import { DashboardComponent } from './components/admin/dashboard/dashboard';
import { ProductManagementComponent } from './components/admin/product-management/product-management';
import { UserManagementComponent } from './components/admin/user-management/user-management';
import { ReportsComponent } from './components/admin/reports/reports';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';

const routes: Routes = [
  // Public routes — no login needed
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected routes — login required
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'products',
    component: ProductListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'products/:id',
    component: ProductDetailComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'wishlist',
    component: WishlistComponent,
    canActivate: [AuthGuard]
  },

  // Admin only routes
  {
    path: 'admin',
    component: DashboardComponent,
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/products',
    component: ProductManagementComponent,
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/users',
    component: UserManagementComponent,
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/reports',
    component: ReportsComponent,
    canActivate: [AdminGuard]
  },

  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }