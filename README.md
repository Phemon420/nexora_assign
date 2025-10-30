# Nexora Assignment - E-commerce Cart Application

A full-stack e-commerce cart application built with Node.js/Express backend and React frontend. The application features user authentication, product browsing from FakeStore API, cart management, and invoice generation.

## Project Structure

```
nexora_assign/
├── backend/                 # Express.js API server
│   ├── config/
│   │   └── db.js           # MongoDB connection configuration
│   ├── controller/
│   │   ├── auth_controller.js    # Authentication logic
│   │   └── cart_controller.js    # Cart management logic
│   ├── helper/
│   │   └── error_handler.js      # Error handling middleware
│   ├── middleware/
│   │   └── middleware.js         # JWT token verification
│   ├── model/
│   │   └── model.js             # MongoDB schemas
│   ├── router/
│   │   ├── auth_router.js       # Authentication routes
│   │   └── cart_router.js       # Cart routes
│   ├── .env                     # Environment variables
│   ├── main.js                  # Server entry point
│   └── package.json
├── frontend/                # React.js application
│   ├── src/
│   │   ├── api/                 # API communication
│   │   ├── components/          # React components
│   │   ├── pages/              # Page components
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # React entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Screenshots

![Application Demo](./screenshots/demo.png)
*Application overview showing the main interface*

![Login Page](./screenshots/login.png)
*User login interface*

![Register Page](./screenshots/register.png)
*User registration interface*

![Products Page](./screenshots/products.png)
*Product browsing page with FakeStore API integration*

![Cart Page](./screenshots/cart.png)
*Shopping cart management interface*

![Invoice Page](./screenshots/invoice.png)
*Generated invoice with GST details*

## Backend Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm package manager

### Installation Steps

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the backend directory with the following variables:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/your_database_name
   JWT_SECRET=your_jwt_secret_key_here
   ```

   **Demo .env file:**
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://om:Om%4012345@cluster0.vcmvnt8.mongodb.net/
   JWT_SECRET=nexora_secret_key
   ```

4. **Start the development server:**
   ```bash
   nodemon main.js
   ```

   The backend server will start on `http://localhost:3000`

### Backend API Routes

#### Authentication Routes (`/auth`)

##### POST `/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Response:**
```json
{
  "message": "User registered successfully"
}
```

**Error Responses:**
- `400`: "All fields are required" or "User already exists"

##### POST `/auth/login`
Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "username": "string",
  "token": "jwt_token_string"
}
```

**Error Responses:**
- `400`: "Invalid username or password"

#### Cart Routes (`/api/cart`)
*All cart routes require JWT token in Authorization header*

##### POST `/api/cart`
Add a product to the user's cart.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "productId": "number (required) - Product ID from FakeStore API",
  "qty": "number (required) - Quantity to add"
}
```

**Response:**
```json
{
  "message": "Item added to cart",
  "cart": {
    "userId": "string",
    "items": [
      {
        "productId": "number",
        "title": "string",
        "price": "number",
        "qty": "number"
      }
    ]
  }
}
```

##### GET `/api/cart`
Retrieve user's cart with calculated totals.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "items": [
    {
      "productId": "number",
      "title": "string",
      "price": "number",
      "qty": "number",
      "subtotal": "number"
    }
  ],
  "total": "number"
}
```

##### DELETE `/api/cart/:id`
Remove a product from the cart.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Parameters:**
- `id`: Product ID to remove

**Response:**
```json
{
  "message": "Item removed from cart",
  "cart": {
    "userId": "string",
    "items": []
  }
}
```

##### POST `/api/cart/checkout`
Generate checkout invoice with GST details.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "items": [
    {
      "productId": "number",
      "title": "string",
      "price": "number",
      "qty": "number",
      "subtotal": "number"
    }
  ],
  "total": "number",
  "timestamp": "string (IST timezone)",
  "Gst": "string (Generated GST number)"
}
```

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm package manager

### Installation Steps

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   The backend URL is configured in `src/api/auth.js`. By default, it's set to:
   ```javascript
   const API_BASE_URL = 'http://localhost:3000';
   ```

   **To change the backend URL:**
   - Edit `frontend/src/api/auth.js`
   - Update the `API_BASE_URL` constant to your backend server URL
   - For production: `const API_BASE_URL = 'https://your-backend-domain.com';`

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173` (Vite default)

### Frontend Technology Stack

- **React 19** - Frontend framework
- **Vite** - Build tool and development server
- **React Router DOM** - Navigation and routing
- **Axios** - HTTP client for API communication
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

### Available Scripts

#### Backend Scripts
```bash
# Development with auto-reload
nodemon main.js

# Production start
node main.js
```

#### Frontend Scripts
```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Features

### Backend Features
- **User Authentication**: JWT-based authentication system
- **Password Security**: Bcrypt password hashing
- **Cart Management**: Add, remove, and view cart items
- **External API Integration**: FakeStore API for product data
- **Invoice Generation**: Automatic GST number generation
- **Error Handling**: Comprehensive error handling middleware
- **CORS Support**: Cross-origin resource sharing enabled
- **Request Logging**: Detailed request logging with timestamps

### Frontend Features
- **Responsive Design**: Mobile-first responsive interface
- **User Authentication**: Login and registration forms
- **Product Browsing**: Integration with FakeStore API
- **Cart Management**: Add/remove items, quantity management
- **Invoice Generation**: Detailed invoice with GST information
- **Token Management**: Automatic JWT token handling
- **Navigation**: Single-page application with React routing

## Dependencies

### Backend Dependencies
- **express**: Web framework for Node.js
- **mongoose**: MongoDB object modeling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT implementation
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **axios**: HTTP client for external API calls
- **body-parser**: Request body parsing middleware

### Frontend Dependencies
- **react**: UI library
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API communication
- **vite**: Build tool and development server
- **tailwindcss**: Utility-first CSS framework

## API Integration

The application integrates with the [FakeStore API](https://fakestoreapi.com/) to fetch product information. Products are retrieved in real-time when users browse the catalog, and product details are stored in the cart for invoice generation.

## Database Schema

### User Schema
```javascript
{
  username: String (required, unique),
  password: String (required, hashed)
}
```

### Cart Schema
```javascript
{
  userId: ObjectId (required),
  items: [
    {
      productId: Number (required),
      title: String (required),
      price: Number (required),
      qty: Number (required)
    }
  ]
}
```

## Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes requiring authentication
- Token verification middleware
- Environment variable protection for sensitive data

## Development Notes

- Backend runs on port 3000 by default
- Frontend development server runs on port 5173
- MongoDB connection uses Mongoose ODM
- All API responses include appropriate HTTP status codes
- Error handling provides detailed error messages for debugging

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify your MONGO_URI in the .env file
   - Ensure your MongoDB Atlas cluster is running
   - Check network access settings in MongoDB Atlas

2. **JWT Token Errors**
   - Ensure JWT_SECRET is set in your .env file
   - Check token expiration (24 hours by default)

3. **CORS Issues**
   - Verify the frontend URL matches the backend CORS configuration
   - Check that the API_BASE_URL in frontend matches your backend URL

4. **Port Conflicts**
   - Change the PORT in your .env file if 3000 is already in use
   - Update the API_BASE_URL in frontend if you change the backend port