# Mini Ecommerce - Setup Instructions

## Quick Start Guide

### Step 1: Database Setup
1. Open MySQL Client or MySQL Workbench
2. Execute the SQL script to create databases:
   ```bash
   mysql -u root -p < database/ecommerce_schema.sql
   ```
3. Verify databases created: `ecommerce_user`, `ecommerce_product`, `ecommerce_order`

### Step 2: Backend Configuration
Each microservice has its own configuration file at `src/main/resources/application.yml`

Update database credentials if different from defaults:
- **Default User:** root
- **Default Password:** root
- **Default Host:** localhost:3306

### Step 3: Start Microservices
Start services in this order:

1. **Service Registry (Eureka)** - Must start first
   ```bash
   cd backend/service-registry
   mvn spring-boot:run
   ```
   Access: http://localhost:8761

2. **API Gateway**
   ```bash
   cd backend/apigateway
   mvn spring-boot:run
   ```

3. **User Microservices** (Read & Write)
   ```bash
   cd backend/user-ms-read
   mvn spring-boot:run
   ```
   ```bash
   cd backend/user-ms-write
   mvn spring-boot:run
   ```

4. **Product Microservice**
   ```bash
   cd backend/product-ms
   mvn spring-boot:run
   ```

5. **Order Microservice**
   ```bash
   cd backend/order-ms
   mvn spring-boot:run
   ```

### Step 4: Start Frontend
```bash
cd frontend/ecommerce-app
npm install
npm start
```
Access: http://localhost:4200

## Microservice Port Mapping

| Service | Port | URL |
|---------|------|-----|
| Service Registry | 8761 | http://localhost:8761 |
| API Gateway | 8080 | http://localhost:8080 |
| User MS Read | 8081 | http://localhost:8081 |
| User MS Write | 8082 | http://localhost:8082 |
| Product MS | 8083 | http://localhost:8083 |
| Order MS | 8084 | http://localhost:8084 |
| Angular App | 4200 | http://localhost:4200 |

## Default Test Accounts

### Admin User
- **Username:** admin
- **Password:** admin123

### Customer User
- **Username:** johndoe
- **Password:** password123

## API Documentation

Swagger UI available at:
- API Gateway: http://localhost:8080/swagger-ui.html
- Individual Services: http://localhost:{port}/swagger-ui.html

## Health Checks

Verify services are running:
```bash
curl http://localhost:8761/eureka/apps
curl http://localhost:8080/actuator/health
curl http://localhost:8081/actuator/health
curl http://localhost:8082/actuator/health
curl http://localhost:8083/actuator/health
curl http://localhost:8084/actuator/health
```

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :PORT_NUMBER
taskkill /PID PID_NUMBER /F

# Linux/Mac
lsof -i :PORT_NUMBER
kill -9 PID
```

### Maven Build Issues
```bash
mvn clean install
mvn -U clean install  # Update all dependencies
```

### Angular Issues
```bash
npm cache clean --force
npm install
npm start
```

## Next Steps

1. Login with admin account
2. Add products via admin panel
3. Switch to customer account
4. Browse products
5. Add to cart
6. Place order
7. View order history

## Support

For issues or questions, refer to the main README.md file.
