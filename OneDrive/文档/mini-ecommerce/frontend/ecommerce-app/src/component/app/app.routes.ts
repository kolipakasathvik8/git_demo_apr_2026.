import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('../login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('../register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('../productlist/productlist').then(m => m.ProductListComponent)
  },
  {
    path: 'product-add',
    loadComponent: () => import('../product-add/product-add').then(m => m.ProductAddComponent)
  },
  {
    path: 'product-edit/:id',
    loadComponent: () => import('../product-edit/product-edit').then(m => m.ProductEditComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('../cart/cart').then(m => m.CartComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('../profile/profile').then(m => m.ProfileComponent)
  },
  {
    path: 'order-history',
    loadComponent: () => import('../order-history/order-history').then(m => m.OrderHistoryComponent)
  }
];
