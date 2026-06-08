import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../service/orderservice';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2>Shopping Cart</h2>
      <div class="row">
        <div class="col-md-8">
          <div class="card">
            <div class="card-body">
              <p>Your shopping cart items will appear here.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card">
            <div class="card-body">
              <h5>Order Summary</h5>
              <p><strong>Subtotal:</strong> \$0.00</p>
              <p><strong>Tax:</strong> \$0.00</p>
              <p><strong>Total:</strong> \$0.00</p>
              <button class="btn btn-success w-100">Proceed to Buy</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CartComponent {
  constructor(private cartService: CartService) { }
}
