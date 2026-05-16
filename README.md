# Jumia App - E-Commerce Platform

A modern, fully-featured e-commerce application built with React and Vite. Browse products, manage your shopping cart, and complete purchases with a seamless user experience.

## 🎯 Features

### User Authentication

- **User Registration**: Create a new account with secure credentials
- **User Login**: Authenticate with existing credentials
- **Protected Routes**: Secure pages that require authentication (Checkout, Orders)
- **Session Management**: Persist user authentication state

### Product Management

- **Product Browsing**: Browse all available products on the Products page
- **Product Details**: View detailed information about individual products
- **Product Search & Filter**: Find products easily (Home page featured items)
- **Home Page**: Showcase featured products and promotions

### Shopping Cart

- **Add to Cart**: Add products to your shopping cart
- **Quantity Management**: Increase/decrease product quantities
- **Remove from Cart**: Delete items from your cart
- **Persistent Storage**: Cart data saved in localStorage
- **Cart Summary**: View total price and item count

### Checkout & Orders

- **Checkout Page**: Complete purchase process
- **Order Confirmation**: Order success page with confirmation details
- **Payment Processing**: Secure checkout workflow

### User Interface

- **Navigation Bar**: Easy navigation across the application
- **Footer**: Consistent footer layout
- **Responsive Design**: Optimized for desktop and mobile
- **Material-UI Components**: Professional UI components
- **Tailwind CSS**: Utility-first CSS framework

## 🛠️ Tech Stack

- **Frontend**: React 19.x
- **Build Tool**: Vite
- **Routing**: React Router 7.x
- **UI Framework**: Material-UI (MUI) 9.x
- **Styling**: Tailwind CSS 4.x
- **Icons**: React Icons
- **State Management**: React Context API
- **Linting**: ESLint

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd jumia-app
```

2. Install dependencies:

```bash
npm install
```

## 🚀 Getting Started

### Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

### Run ESLint

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── pages/               # Page components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── ProductDetailsPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrderSuccessPage.jsx
│   ├── LoginPage.jsx
│   └── RegisterPage.jsx
├── components/          # Reusable components
│   ├── NavBar.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── BackButton.jsx
│   └── ProtectedRoute.jsx
├── context/             # React Context
│   ├── AuthContext.jsx  # User authentication
│   └── CartContext.jsx  # Shopping cart management
├── utils/               # Utility functions
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🔐 Authentication Context

Manages user login/registration state and provides authentication data to protected routes.

## 🛒 Cart Context

Handles:

- Adding/removing products from cart
- Quantity management
- Cart persistence using localStorage
- Cart item calculations

## 🔒 Protected Routes

Certain routes (Checkout, OrderSuccess) are protected and require user authentication. Unauthorized users are redirected to the login page.

## 🎨 Styling

The application uses a combination of:

- **Tailwind CSS**: For utility-first responsive design
- **Material-UI**: For pre-built, accessible UI components
- **Emotion**: CSS-in-JS solution for dynamic styling

## 📝 License

This project is part of RAD5 TechX coursework for Week 16.

## 👨‍💻 Development

This is a learning project focused on:

- React component architecture
- State management with Context API
- React Router navigation
- E-commerce workflow implementation
- Modern CSS frameworks and UI libraries
