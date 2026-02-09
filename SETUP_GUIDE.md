# 🌍 Exploreza - Full Stack Travel Booking Website

A modern, international travel booking platform with authentication, booking system, and payment integration.

## 📦 Project Structure

```
LandingPage/
├── frontend/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   └── data/                # Mock data
│   ├── package.json
│   └── vite.config.js
│
└── backend/                     # Express + MongoDB backend
    ├── models/                  # Database schemas
    ├── routes/                  # API routes
    ├── controllers/             # Business logic
    ├── middleware/              # Auth & validation
    ├── config/                  # Database config
    ├── server.js                # Main server file
    ├── .env                     # Environment variables
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB installed locally or MongoDB Atlas account
- Stripe account (for payments)
- Gmail account (for email notifications)

### Backend Setup

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Setup MongoDB:**
   - Local: Run `mongod` in terminal
   - Or update `MONGODB_URI` in `.env` with MongoDB Atlas connection string

4. **Configure .env file:**
```
MONGODB_URI=mongodb://localhost:27017/exploreza
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password

STRIPE_API_KEY=sk_test_your_stripe_test_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

FRONTEND_URL=http://localhost:5173
```

5. **Start backend server:**
```bash
npm run dev
```
Server will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create `.env` file in frontend root:**
```
VITE_API_URL=http://localhost:5000/api
```

3. **Start frontend dev server:**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

## ✨ Features

### User Management
- ✅ User Registration with validation
- ✅ User Login with JWT authentication
- ✅ Profile management
- ✅ Password change
- ✅ Email verification (ready)

### Booking System
- ✅ Browse destinations
- ✅ Create bookings with date selection
- ✅ View booking history
- ✅ Update bookings
- ✅ Cancel bookings
- ✅ Booking confirmation emails

### Payment Integration
- ✅ Stripe payment processing
- ✅ Create payment intents
- ✅ Confirm payments
- ✅ Payment status tracking

### Contact & Support
- ✅ Contact form submission
- ✅ Automated email responses
- ✅ Admin message management

### Design Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Modern UI with Tailwind CSS
- ✅ Attractive hover effects
- ✅ Color-changing hero heading

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/me              - Get current user (protected)
PUT    /api/auth/profile         - Update profile (protected)
PUT    /api/auth/change-password - Change password (protected)
POST   /api/auth/logout          - Logout (protected)
```

### Booking Endpoints
```
POST   /api/bookings                           - Create booking (protected)
GET    /api/bookings                           - Get user bookings (protected)
GET    /api/bookings/:id                       - Get booking details (protected)
PUT    /api/bookings/:id                       - Update booking (protected)
DELETE /api/bookings/:id                       - Cancel booking (protected)
POST   /api/bookings/payment/create-intent     - Create Stripe payment (protected)
POST   /api/bookings/payment/confirm           - Confirm payment (protected)
```

### Contact Endpoints
```
POST   /api/contact         - Send contact message
GET    /api/contact         - Get all messages (admin)
PUT    /api/contact/:id/read - Mark message as read
```

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS protection
- Input validation
- Rate limiting ready (can be added)

## 💳 Payment Setup

### Stripe Test Keys
1. Go to [stripe.com](https://stripe.com)
2. Create account and get test API keys
3. Add keys to `.env` file
4. Use test card: `4242 4242 4242 4242` with any future date and CVC

### Email Setup
1. Enable 2-Factor Authentication in Gmail
2. Generate App-specific password
3. Use app password in `.env` `EMAIL_PASS`

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure MongoDB is running: `mongod`
- Check backend is running: `npm run dev` in backend folder
- Verify `.env` variables are set correctly

### API Connection Errors
- Frontend URL in backend `.env` must match frontend port
- Backend API URL in frontend `.env` must match backend port
- CORS is enabled for frontend origin

### Email Not Sending
- Check Gmail app password (not regular password)
- Verify 2FA is enabled on Gmail
- Check EMAIL_USER and EMAIL_PASS in `.env`

### Stripe Payment Issues
- Use test API keys (sk_test_...)
- Test card: 4242 4242 4242 4242
- Any future expiry date works
- Any 3-4 digit CVC works

## 🌐 Deployment

### Backend (Heroku/Railway/Render)
```bash
# Create Procfile
web: node server.js

# Deploy with Git
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist folder to Vercel/Netlify
```

## 📝 Environment Variables Checklist

- [ ] MongoDB URI configured
- [ ] JWT Secret set (change from default)
- [ ] Stripe API keys added
- [ ] Gmail credentials configured
- [ ] Frontend URL updated
- [ ] Backend URL in frontend .env

## 🎯 Next Steps

1. ✅ Backend setup complete
2. ✅ Frontend integration ready
3. Next: Deploy to production
4. Next: Set up domain SSL
5. Next: Enable 2FA for user accounts

## 📞 Support

For issues or questions:
- Check the backend README.md
- Review API documentation
- Check console logs for errors
- Verify .env variables

## 📄 License

ISC

## 👨‍💻 Author

Prashant Kumar - Created with ❤️

---

**Happy Coding! 🚀**
