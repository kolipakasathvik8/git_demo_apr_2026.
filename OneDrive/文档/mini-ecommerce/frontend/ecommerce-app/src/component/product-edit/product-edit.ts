import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../service/productservice';
import { IProduct } from '../../interface/IProduct';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h4>Edit Product</h4>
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
                <button type="submit" class="btn btn-primary">Update Product</button>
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
export class ProductEditComponent implements OnInit {
  product: IProduct = {
    prodName: '',
    prodDesc: '',
    prodCat: '',
    make: '',
    availableQty: 0,
    price: 0,
    uom: ''
  };
  productId: number = 0;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.productId = params['id'];
      this.loadProduct();
    });
  }

  loadProduct() {
    this.productService.getProductById(this.productId).subscribe({
      next: (response) => {
        this.product = response;
      },
      error: (err) => {
        console.error('Error loading product', err);
      }
    });
  }

  onSave() {
    this.productService.updateProduct(this.product).subscribe({
      next: (response) => {
        alert('Product updated successfully!');
        this.router.navigate(['/products']);
      },
      error: (err) => {
        alert('Error updating product');
      }
    });
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}
