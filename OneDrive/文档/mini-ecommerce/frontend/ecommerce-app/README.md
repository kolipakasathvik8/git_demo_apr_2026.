# Mini Ecommerce Frontend

Angular 21 standalone application for the Mini Ecommerce platform.

## Features

- User authentication (Login/Register)
- Product catalog browsing
- Product search and filtering
- Shopping cart management
- Order placement and tracking
- User profile management
- Admin product management (Add/Edit/Delete)
- Responsive Bootstrap 5 UI

## Project Structure

```
ecommerce-app/
├── src/
│   ├── component/              # Angular Components
│   │   ├── app/               # Root component
│   │   ├── login/             # Login component
│   │   ├── register/          # Registration component
│   │   ├── productlist/       # Product listing
│   │   ├── product-add/       # Add product (Admin)
│   │   ├── product-edit/      # Edit product (Admin)
│   │   ├── cart/              # Shopping cart
│   │   ├── profile/           # User profile
│   │   └── order-history/     # Order tracking
│   ├── interface/             # TypeScript interfaces
│   ├── service/               # Angular services
│   ├── util/                  # Utilities and constants
│   ├── index.html            # Main HTML file
│   ├── main.ts               # Bootstrap file
│   └── styles.css            # Global styles
├── public/                    # Static assets
├── angular.json              # Angular configuration
├── package.json              # Dependencies
└── tsconfig.json             # TypeScript configuration
```

## Components

### Login Component
- User authentication
- Error handling
- Redirect to appropriate dashboard

### Register Component
- Customer registration only
- Form validation
- Success notification

### Product List Component
- Browse all products
- Search by category/name/price
- Add to cart functionality
- Infinite scrolling

### Product Add/Edit Components
- Admin only functionality
- Form validation
- Category dropdown

### Cart Component
- View cart items
- Update quantities
- Delete items
- Order summary
- Checkout

### Profile Component
- View user details
- Update profile information
- Form validation

### Order History Component
- View all orders
- Order status tracking
- Cancel orders

## Services

### UserService
- Login/Register
- Get user details
- Update user
- Logout
- Local storage management

### ProductService
- Get all products
- Get product by ID
- Create product
- Update product
- Delete product
- Search products

### OrderService (CartService)
- Add product to cart
- Get cart
- Update cart quantity
- Delete cart item
- Clear cart

## Interfaces

### IUser
- User profile data
- Role information

### IProduct
- Product details
- Inventory info

### ICart
- Cart items
- Total calculations

### IOrder
- Order information
- Status tracking

## Installation

### Prerequisites
- Node.js 18+
- npm 10+

### Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Navigate to `http://localhost:4200/`

## Development

### Adding Components
```bash
ng generate component component-name
```

### Adding Services
```bash
ng generate service service-name
```

### Building for Production
```bash
npm run build
```

Output goes to `dist/ecommerce-app/`

## Testing

Run unit tests:
```bash
npm test
```

## API Integration

All API calls go through the API Gateway at `http://localhost:8080`

Base URL: `http://localhost:8080/api`

Endpoints:
- Users: `/api/users`
- Products: `/api/products`
- Cart: `/api/cart`
- Orders: `/api/orders`

## Configuration

Update API base URL in `src/util/appcontant.ts`:
```typescript
public static readonly API_BASE_URL = 'http://localhost:8080/api';
```

## Styling

- Bootstrap 5 for UI framework
- Custom CSS in component directories
- Global styles in `src/styles.css`

## Error Handling

- HTTP interceptor for error responses
- User-friendly error messages
- Form validation messages

## Authentication

- Login credentials stored in localStorage
- Token-based authentication (if implemented)
- Automatic logout on session expiry

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Optimization

- Lazy loading for routes
- OnPush change detection
- Tree-shaking
- Production build optimizations

## Troubleshooting

### Port 4200 already in use
```bash
ng serve --port 4300
```

### Node modules issues
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm run build --verbose
```

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

Educational purposes only.

---

**Version:** 1.0.0-SNAPSHOT  
**Last Updated:** June 2026
