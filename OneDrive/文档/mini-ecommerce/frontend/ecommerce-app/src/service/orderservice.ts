import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICart } from '../interface/ICart';
import { AppConstants } from '../util/appcontant';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private http: HttpClient) { }

  addProductToCart(userId: number, productId: number, quantity: number): Observable<ICart> {
    return this.http.post<ICart>(
      `${AppConstants.CART_API}/addProd`,
      { userId, productId, quantity }
    );
  }

  getCartByUserId(userId: number): Observable<ICart> {
    return this.http.get<ICart>(`${AppConstants.CART_API}/${userId}`);
  }

  updateCartQuantity(cartId: number, productId: number, quantity: number): Observable<ICart> {
    return this.http.put<ICart>(
      `${AppConstants.CART_API}/update`,
      { cartId, productId, quantity }
    );
  }

  deleteCartItem(itemId: number): Observable<void> {
    return this.http.delete<void>(`${AppConstants.CART_API}/deleteProd/${itemId}`);
  }

  clearCart(): void {
    localStorage.removeItem(AppConstants.CART_KEY);
  }
}
