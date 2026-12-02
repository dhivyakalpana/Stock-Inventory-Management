# StockFlow – Stock Inventory and Management System

A full-stack inventory management application built using **Java, Spring Boot Microservices, React.js and PostgreSQL**.

StockFlow aims to simplify inventory operations by helping businesses manage products, warehouses, suppliers, stock movements and orders through a centralized application.

## Business Problem

Many businesses manage their inventory using spreadsheets or disconnected systems. This can lead to:

- Inaccurate stock information.
- Difficulty tracking stock movements.
- Overstocking and unexpected stock shortages.
- Poor visibility into warehouse inventory.
- Manual supplier and purchase-order management.
- Delays in inventory reporting and decision-making.

**StockFlow aims to address these challenges** through a centralized inventory management platform.

## Key Features

- **Dashboard:** Overview of inventory activities and important business metrics.
- **Product Management:** Create, view, update and manage products.
- **Inventory Management:** Monitor available stock and inventory levels.
- **Stock Movements:** Track stock-related transactions.
- **Warehouse Management:** Organize warehouse information.
- **Supplier Management:** Maintain supplier details.
- **Order Management:** Manage inventory-related orders.
- **Procurement:** Support purchasing and replenishment workflows.
- **Reports:** View inventory and operational reports.
- **Notifications:** Display important inventory-related updates.
- **Authentication:** User registration, login and protected application routes.

## Technology Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- React Router
- Axios
- Bootstrap
- Recharts
- Lucide React

### Backend
- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Spring Security
- REST APIs
- JWT Authentication
- Maven

### Database and Infrastructure
- PostgreSQL
- Microservices Architecture
- API Gateway
- Service Discovery
- Git and GitHub

## Microservices Architecture

The backend is organized into independent business services.

| Service | Responsibility |
|---|---|
| API Gateway | Central entry point for client requests |
| Auth Service | User authentication and authorization |
| Product Service | Product information management |
| Inventory Service | Stock and inventory operations |
| Warehouse Service | Warehouse management |
| Supplier Service | Supplier management |
| Order Service | Order processing |
| Notification Service | Application notifications |
| Reporting Service | Inventory reporting |
| Procurement Service | Purchasing and replenishment |
| Service Registry | Service registration and discovery |

## Project Structure

```text
Stock_Inventory_Management/
│
├── backend/
│   ├── api-gateway/
│   ├── auth-service/
│   ├── product-service/
│   ├── inventory-service/
│   ├── warehouse-service/
│   ├── supplier-service/
│   ├── order-service/
│   ├── notification-service/
│   ├── reporting-service/
│   ├── procurement-service/
│   ├── service-registry/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── hooks/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Application Configuration

The frontend uses the API Gateway as its backend entry point.

Configure the frontend `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Configure database connections and authentication secrets in the appropriate backend service configuration files or environment variables.

Do not commit database passwords, JWT private keys or other sensitive credentials.

## Running the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## Backend Services

The backend services are developed as separate Spring Boot applications and are intended to run independently.

Configure the required database and service settings before starting them.

## Learning Objectives

This project demonstrates practical implementation of:

- Java full-stack development.
- Spring Boot REST API development.
- Microservices architecture.
- Layered backend architecture.
- React component-based development.
- Redux Toolkit state management.
- JWT-based authentication.
- Database integration.
- Frontend and backend integration.

## Future Enhancements

- Automated low-stock alerts.
- Barcode-based product tracking.
- Advanced inventory analytics.
- Cloud deployment.
- Automated testing and CI/CD pipelines.

## Author

**Dhivya A.**

GitHub: https://github.com/dhivyakalpana

LinkedIn: https://linkedin.com/in/dhivya-asokan-7945a1282

---

*StockFlow – Simplifying Inventory Management Through Technology.*
