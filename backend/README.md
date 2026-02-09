# Exploreza Backend API

International Travel Booking Backend with Authentication, Booking System, and Payment Integration.

## 🚀 Features

- **User Authentication**: Register, Login, Profile Management
- **Booking System**: Create, Update, Cancel bookings
- **Payment Integration**: Stripe payment processing
- **Email Notifications**: Automated emails for bookings and inquiries
- **Contact Management**: User inquiry collection
- **JWT Security**: Secure API endpoints

## 📋 Requirements

- Node.js v14+
- MongoDB
- Stripe Account (for payments)
- Gmail Account (for emails)

## 🔧 Installation

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
Create `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/exploreza
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
STRIPE_API_KEY=sk_test_your_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
```

4. **Start MongoDB:**
```bash
mongod
```

5. **Run server:**
```bash
npm run dev
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `PUT /api/auth/change-password` - Change password (protected)
- `POST /api/auth/logout` - Logout (protected)

### Bookings
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings` - Get user bookings (protected)
- `GET /api/bookings/:id` - Get booking details (protected)
- `PUT /api/bookings/:id` - Update booking (protected)
- `DELETE /api/bookings/:id` - Cancel booking (protected)
- `POST /api/bookings/payment/create-intent` - Create payment intent (protected)
- `POST /api/bookings/payment/confirm` - Confirm payment (protected)

### Contact
- `POST /api/contact` - Send contact message
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id/read` - Mark as read (admin)

## 🔐 Authentication

Include JWT token in header:
```
Authorization: Bearer <token>
```

## 💳 Payment Flow

1. Create booking
2. Create payment intent (returns clientSecret)
3. Process payment on frontend with Stripe
4. Confirm payment with paymentIntentId

## 📧 Email Setup

Using Gmail SMTP:
1. Enable 2FA in Gmail
2. Generate App Password
3. Use app password in EMAIL_PASS

## 🐛 Troubleshooting

- **MongoDB Connection**: Ensure MongoDB is running
- **Email Issues**: Check Gmail app password and 2FA enabled
- **CORS Errors**: Update FRONTEND_URL in .env
- **Stripe Issues**: Verify API keys in .env

## 📄 License

ISC

## 👨‍💻 Author

Prashant Kumar
