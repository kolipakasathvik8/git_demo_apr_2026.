package com.wipro.product_ms.service;

import java.util.List;

import com.wipro.product_ms.entity.Product;

public interface ProductService {

    Product addProduct(Product product);

    Product updateProduct(Product product);

    void deleteProduct(Long id);

    Product getProductById(Long id);

    List<Product> getAllProducts();
}