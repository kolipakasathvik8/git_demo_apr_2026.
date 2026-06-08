import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../service/productservice';
import { IProduct } from '../../interface/IProduct';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h4>Add New Product</h4>
            </div>
            <div class="card-body">
              <form (ngSubmit)="onSave()">
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Product Name:</label>
                      <input type="text" class="form-control" [(ngModel)]="product.prodName" name="prodName" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Category:</label>
                      <select class="form-control" [(ngModel)]="product.prodCat" name="prodCat" required>
                        <option value="">Select Category</option>
                        <option value="electronics">Electronics</option>
                        <option value="apparel">Apparel</option>
                        <option value="kitchen">Kitchen</option>
                        <option value="books">Books</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div class="form-group">
                  <label>Description:</label>
                  <textarea class="form-control" [(ngModel)]="product.prodDesc" name="prodDesc" required></textarea>
                </div>
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Price:</label>
                      <input type="number" class="form-control" [(ngModel)]="product.price" name="price" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Quantity:</label>
                      <input type="number" class="form-control" [(ngModel)]="product.availableQty" name="availableQty" required>
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>UOM:</label>
                      <input type="text" class="form-control" [(ngModel)]="product.uom" name="uom" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Make:</label>
                      <input type="text" class="form-control" [(ngModel)]="product.make" name="make" required>
                    </div>
                  </div>
                </div>
                <button type="submit" class="btn btn-primary">Save Product</button>
                <button type="button" class="btn btn-secondary ms-2" (click)="onCancel()">Cancel</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ProductAddComponent {
  product: IProduct = {
    prodName: '',
    prodDesc: '',
    prodCat: '',
    make: '',
    availableQty: 0,
    price: 0,
    uom: ''
  };

  constructor(private productService: ProductService, private router: Router) { }

  onSave() {
    this.productService.createProduct(this.product).subscribe({
      next: (response) => {
        alert('Product added successfully!');
        this.router.navigate(['/products']);
      },
      error: (err) => {
        alert('Error adding product');
      }
    });
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}
