import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../service/productservice';
import { CartService } from '../../service/orderservice';
import { IProduct } from '../../interface/IProduct';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <h2>Product Catalogue</h2>
      <div class="row mb-4">
        <div class="col-md-6">
          <input type="text" class="form-control" placeholder="Search products" [(ngModel)]="searchTerm">
        </div>
        <div class="col-md-4">
          <select class="form-control" [(ngModel)]="selectedCategory">
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="apparel">Apparel</option>
            <option value="kitchen">Kitchen</option>
            <option value="books">Books</option>
          </select>
        </div>
        <div class="col-md-2">
          <button class="btn btn-primary w-100" (click)="onSearch()">Search</button>
        </div>
      </div>

      <div class="row">
        <div class="col-md-3" *ngFor="let product of products">
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">{{ product.prodName }}</h5>
              <p class="card-text">{{ product.prodDesc }}</p>
              <p><strong>Price:</strong> \${{ product.price }}</p>
              <p><strong>Qty:</strong> {{ product.availableQty }}</p>
              <button class="btn btn-warning w-100" (click)="onAddToCart(product.id!)">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ProductListComponent implements OnInit {
  products: IProduct[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';

  constructor(private productService: ProductService, private cartService: CartService) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.products = response;
      },
      error: (err) => {
        console.error('Error loading products', err);
      }
    });
  }

  onSearch() {
    if (this.searchTerm || this.selectedCategory) {
      this.productService.searchProducts(this.searchTerm, this.selectedCategory).subscribe({
        next: (response) => {
          this.products = response;
        },
        error: (err) => {
          console.error('Error searching products', err);
        }
      });
    } else {
      this.loadProducts();
    }
  }

  onAddToCart(productId: number) {
    alert('Product added to cart!');
  }
}
