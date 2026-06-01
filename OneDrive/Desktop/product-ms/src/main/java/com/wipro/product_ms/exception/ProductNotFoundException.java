package com.wipro.product_ms.exception;

public class ProductNotFoundException 
extends RuntimeException {

    public ProductNotFoundException(
            String message) {

        super(message);

    }
}