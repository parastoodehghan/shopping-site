# 🛒 Shopping Cart Application (React + Redux)

## Overview

This is a simple e-commerce frontend application built with React.  
It includes authentication flow, protected routes, and a fully functional shopping cart system using Redux with persistent state stored in localStorage.

Users can sign up, log in, browse products, and manage items in their shopping basket.

---

## Features

- User Sign Up and Login system
- Protected route for Basket page
- Add, increase, decrease, and remove cart items
- Persistent cart state using localStorage
- State management with Redux (classic Redux)
- Form validation using Yup + React Hook Form
- API integration with Axios
- Toast notifications for user feedback

---

## Tech Stack

- React
- React Router
- Redux
- React Redux
- Axios
- React Hook Form
- Yup
- React Hot Toast
- Tailwind CSS

---

## Authentication Flow

- User registration data is sent to an API
- Login verifies username and password from API data
- Login state is stored in localStorage
- Basket route is protected and accessible only for logged-in users

---

## 🛒 Shopping Cart Logic

- If an item already exists in the cart → its quantity increases
- If not → it is added with quantity = 1
- Decreasing quantity removes item when it reaches zero
- Cart state is persisted using localStorage

---

## 📂 Project Structure

```bash
src/
 ├── pages/
 ├── components/
 ├── redux/
 │    ├── actions/
 │    ├── reducers/
 │    ├── store/
 ├── constants/
```
