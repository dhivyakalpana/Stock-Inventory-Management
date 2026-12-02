
# StockFlow - Stock Inventory Management System

A React-based frontend for a Stock Inventory and Management System.

## Technologies

- React
- Vite
- React Router
- Redux Toolkit
- React Redux
- Axios
- Bootstrap
- Lucide React
- Recharts

## Prerequisites

- Node.js
- npm
- Backend API Gateway running on port 8080

## Installation

Open a terminal inside the frontend folder.

Run:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the frontend root directory.

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Start Development Server

```bash
npm run dev
```

Open:

http://localhost:5173

## Production Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Main Features

- Dashboard
- Product Management
- Inventory Management
- Stock Movements
- Supplier Management
- Warehouse Management
- Order Management
- Procurement Management
- Reports
- Notifications
- User Authentication
- Application Settings
- Light and Dark Theme
- Responsive Layout

## Project Structure

```text
src/
├── components/
│   ├── auth/
│   ├── common/
│   ├── dashboard/
│   ├── layout/
│   ├── notifications/
│   ├── orders/
│   ├── products/
│   ├── procurement/
│   ├── reports/
│   ├── suppliers/
│   └── warehouses/
├── hooks/
├── pages/
├── redux/
├── routes/
├── utils/
├── App.jsx
├── App.css
├── DarkTheme.css
├── api.js
└── main.jsx
```

## Backend Integration

The frontend communicates with backend services through the API Gateway.

Default API Gateway URL:

http://localhost:8080

Verify API endpoint paths and request/response DTOs against the actual backend controllers before integration testing.
