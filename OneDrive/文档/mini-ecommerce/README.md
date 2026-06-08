# Mini Ecommerce Application

A full-stack microservices-based ecommerce application built with **Spring Boot**, **Angular**, and **MySQL**.

## Project Structure

```
mini-ecommerce/
├── backend/
│   ├── apigateway/                 # Spring Cloud API Gateway
│   ├── service-registry/           # Eureka Service Registry
│   ├── user-ms-read/               # User Query Microservice (CQRS)
│   ├── user-ms-write/              # User Command Microservice (CQRS)
│   ├── product-ms/                 # Product Management Microservice
│   └── order-ms/                   # Order Management Microservice
├── frontend/
│   └── ecommerce-app/              # Angular Standalone Application
└── database/
    └── ecommerce_schema.sql        # MySQL Database Schema
```

## Technology Stack

### Backend
- **Java Version:** 17 or 21
- **Spring Boot:** 3.4.6
- **Spring Cloud:** 2024.0.1
- **Database:** MySQL 8.0+
- **Message Broker:** Apache Kafka
- **Service Discovery:** Netflix Eureka
- **API Documentation:** Springdoc OpenAPI (Swagger)
- **Distributed Logging:** Micrometer + Zipkin
- **Circuit Breaker:** Resilience4j

### Frontend
- **Framework:** Angular 21 (Standalone Components)
- **UI Framework:** Bootstrap 5
- **HTTP Client:** Angular HttpClient
- **Routing:** Angular Router
- **Testing:** Jasmine/Karma

### Design Patterns
- **CQRS:** Command Query Responsibility Segregation (User MS split)
- **SAGA:** Distributed transactions with compensation
- **OpenFeign:** Synchronous inter-service communication
- **Kafka Events:** Asynchronous event-driven architecture
- **DDD Aggregate:** Domain-driven design with aggregates

## Microservices

### 1. API Gateway (Port: 8080)
- Routes requests to appropriate microservices
- Implements cross-cutting concerns
- Path-based routing configuration

### 2. Service Registry (Port: 8761)
- Eureka Server for service discovery
- Enables dynamic service registration/deregistration

### 3. User Microservice - Read (Port: 8081)
- Query operations for user data
- CQRS Read Model
- No write operations

### 4. User Microservice - Write (Port: 8082)
- Create, Update, Delete user operations
- CQRS Write Model
- Publishes events to Kafka

### 5. Product Microservice (Port: 8083)
- Product CRUD operations
- Inventory management
- Admin only access (via API Gateway)
- Kafka consumer for order events

### 6. Order Microservice (Port: 8084)
- Order and Cart management
- SAGA pattern implementation
- Circuit breaker for resilience
- Kafka producer for order events

## Database Schema

Three separate databases for microservices:
- **ecommerce_user:** User management data
- **ecommerce_product:** Product catalog
- **ecommerce_order:** Orders, carts, and transaction data

## API Endpoints

### User Management
```
POST   /api/users/login              - User login
POST   /api/users                    - Create user
PUT    /api/users                    - Update user
DELETE /api/users                    - Delete user
GET    /api/users/get/{id}          - Get user by ID
GET    /api/users/menu/{id}         - Get user menu
POST   /api/users/logout            - User logout
```

### Product Management
```
POST   /api/products                - Create product (Admin)
PUT    /api/products                - Update product (Admin)
DELETE /api/products/{id}           - Delete product (Admin)
GET    /api/products                - List all products
GET    /api/products/{id}           - Get product details
GET    /api/products/search         - Search products
```

### Cart Management
```
POST   /api/cart/addProd           - Add product to cart
DELETE /api/cart/deleteProd/{id}   - Delete from cart
PUT    /api/cart/update            - Update cart quantity
GET    /api/cart/{userId}          - Get user cart
```

### Order Management
```
POST   /api/orders                 - Create order
PUT    /api/orders/{id}            - Cancel order
GET    /api/orders                 - Get all orders
GET    /api/orders/{userId}        - Get user orders
GET    /api/orders/{orderId}       - Get order details
```

## Getting Started

### Prerequisites
- Java 17 or 21
- Node.js 18+
- MySQL 8.0+
- Apache Kafka (optional, for async communication)
- Maven 3.8+

### Backend Setup

1. **Create Databases:**
   ```sql
   mysql -u root -p < database/ecommerce_schema.sql
   ```

2. **Configure Application Properties:**
   - Update datasource URLs in each microservice's `application.yml`
   - Set Kafka bootstrap servers if using async communication

3. **Run Microservices:**
   ```bash
   # Terminal 1: Service Registry
   cd backend/service-registry
   mvn spring-boot:run

   # Terminal 2: API Gateway
   cd backend/apigateway
   mvn spring-boot:run

   # Terminal 3: User MS Read
   cd backend/user-ms-read
   mvn spring-boot:run

   # Terminal 4: User MS Write
   cd backend/user-ms-write
   mvn spring-boot:run

   # Terminal 5: Product MS
   cd backend/product-ms
   mvn spring-boot:run

   # Terminal 6: Order MS
   cd backend/order-ms
   mvn spring-boot:run
   ```

### Frontend Setup

1. **Install Dependencies:**
   ```bash
   cd frontend/ecommerce-app
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```
   Application available at: `http://localhost:4200`

3. **Build for Production:**
   ```bash
   npm run build
   ```

## Configuration

### Default Credentials
- **Admin User:** username: `admin` | password: `admin123`
- **Customer User:** username: `johndoe` | password: `password123`

### Service URLs
- **API Gateway:** http://localhost:8080
- **Service Registry:** http://localhost:8761
- **User MS Read:** http://localhost:8081
- **User MS Write:** http://localhost:8082
- **Product MS:** http://localhost:8083
- **Order MS:** http://localhost:8084

## API Documentation

Access Swagger UI at:
- API Gateway: `http://localhost:8080/swagger-ui.html`
- User MS Read: `http://localhost:8081/swagger-ui.html`
- User MS Write: `http://localhost:8082/swagger-ui.html`
- Product MS: `http://localhost:8083/swagger-ui.html`
- Order MS: `http://localhost:8084/swagger-ui.html`

## Features

### User Management
- User registration (customer only)
- User login/logout
- Profile update
- Role-based access control (Admin/Customer)

### Product Management
- Add/Edit/Delete products (Admin)
- Search products by category, name, price
- View product details
- Inventory management

### Order Management
- Add products to cart
- Update cart quantities
- Place orders
- Cancel orders
- Order history tracking
- SAGA pattern for distributed transactions

### System Features
- Microservices architecture
- Service discovery (Eureka)
- API Gateway pattern
- CQRS for user queries
- Asynchronous communication (Kafka)
- Distributed logging (Zipkin)
- Circuit breaker pattern
- Exception handling
- Swagger API documentation

## Testing

### Backend
```bash
# Run unit tests
mvn test

# Run with coverage
mvn test jacoco:report
```

### Frontend
```bash
# Run unit tests
npm test

# Run with coverage
npm run test:coverage
```

## Deployment

### Docker Support (Future)
- Containerization with Docker
- Docker Compose for orchestration

### Cloud Deployment (Future)
- Azure Container Instances
- Kubernetes support

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check datasource URL in application.yml
- Ensure database exists and user has permissions

### Service Discovery Issues
- Verify Eureka server is running on port 8761
- Check Eureka dashboard: `http://localhost:8761`

### Kafka Connection Issues
- Ensure Kafka broker is running (if using async)
- Check bootstrap-servers configuration
- Verify topics exist

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is for educational purposes.

## Contact

For questions or support, please reach out to the development team.

---

**Last Updated:** June 2026  
**Version:** 1.0.0-SNAPSHOT
