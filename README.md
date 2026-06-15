# Pizza Desk

**Pizza Desk** is a feature-rich, full-stack Pizza Delivery Web Application built using the MERN stack (MongoDB, Express, React, Node.js). 

It features a customized "Make Your Own Pizza" builder, user authentication, a dashboard interface for administrators to manage inventory/orders, and a local development checkout fallback mechanism.

---

## 🚀 Key Features

### For Users:
- **Registration & Authentication**: Secure sign-up, sign-in, JWT session verification, email verification, and password reset flows.
- **Pizza Menu**: Browse a variety of standard pizzas, customize sizes, select quantities, and add items to the shopping cart.
- **Make Your Own Pizza**: Select size, pizza base, toppings (up to 3), sauce, and cheese type. Prices calculate dynamically based on selections.
- **Cart & Simulated Checkout**: Manage cart items, view dynamic subtotal calculation, and check out instantly using the local dev mock checkout.
- **My Orders**: View current order history and track order status (Pending or Delivered).

### For Administrators:
- **Admin Dashboard**: Accessible from the dropdown menu for admin accounts.
- **Orders Management**: View all orders placed by all users. Click the **"Deliver"** button to confirm delivery and reflect status to users instantly.
- **Inventory Control**: View, add, update, or delete Pizzas, Bases, and Toppings.
- **User Directory**: View names, emails, addresses, and user IDs of all registered accounts.

---

## 🛠️ Tech Stack
- **Database**: MongoDB (via Mongoose)
- **Frontend**: React.js, Redux, Axios, Chakra UI, Ant Design, Bootstrap
- **Backend**: Node.js, Express.js, JWT, Nodemailer (for emails)
- **Tooling**: Concurrently (runs frontend & backend in parallel)

---

## 🔑 Seeded Accounts
The database automatically seeds default users and inventory. Use these credentials to test the flows:

| Role  | Email | Password |
|---|---|---|
| **Admin** | `admin@pizza.com` | `AdminPassword@123` |
| **User**  | `user@pizza.com`  | `UserPassword@123` |

---

## ⚙️ Running Locally

### Prerequisites
- Node.js installed
- MongoDB service running locally on port `27017` (e.g. `mongodb://localhost:27017/pizza-delivery`)

### Quick Start
You can run both frontend and backend concurrently from the workspace root:

1. Open your terminal in the root workspace folder (`Pizza_delivery_application`).
2. Run the start script:
   ```bash
   npm start
   ```
   *This starts the Node backend on `http://localhost:8080` and the React dev server on `http://localhost:3000`, automatically opening your browser.*

---

## 🧪 Local Testing & Checkout Mocking
- To enable easy local development without unconfigured payment API keys, the application automatically catches Razorpay connection errors and falls back to **simulating a successful transaction**.
- Placing an order will automatically create a mock transaction, clear your cart, save the order inside MongoDB, and allow administrators to immediately view and confirm it on the **Admin panel**.
