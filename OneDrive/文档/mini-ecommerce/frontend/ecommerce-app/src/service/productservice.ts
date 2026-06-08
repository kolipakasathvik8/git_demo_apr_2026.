import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProduct } from '../interface/IProduct';
import { AppConstants } from '../util/appcontant';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${AppConstants.PRODUCT_API}`);
  }

  getProductById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${AppConstants.PRODUCT_API}/${id}`);
  }

  createProduct(product: IProduct): Observable<IProduct> {
    return this.http.post<IProduct>(`${AppConstants.PRODUCT_API}`, product);
  }

  updateProduct(product: IProduct): Observable<IProduct> {
    return this.http.put<IProduct>(`${AppConstants.PRODUCT_API}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${AppConstants.PRODUCT_API}/${id}`);
  }

  searchProducts(searchTerm: string, category: string): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(
      `${AppConstants.PRODUCT_API}/search?term=${searchTerm}&category=${category}`
    );
  }
}
