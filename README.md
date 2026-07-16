# 🔐 MERN Login & OTP Authentication System

A full-stack authentication system built using the **MERN Stack** that provides secure user registration and login with **Email OTP Verification**, **JWT Authentication**, and **HTTP-Only Cookies**.

This project demonstrates a professional authentication workflow commonly used in modern web applications.

---

## 🚀 Features

### 👤 User Registration
- Register with Username, Email, and Password
- Password securely hashed using **bcrypt**
- Email OTP sent for account verification
- OTP expires after **5 minutes**
- User account activated only after successful OTP verification

### 🔑 User Login
- Login using registered Email and Password
- Email OTP verification for additional security
- JWT token generated after successful OTP verification
- Authentication stored using **HTTP-Only Cookies**

### 🔒 Security
- JWT Authentication
- HTTP-Only Cookies
- Password Hashing (bcrypt)
- Email OTP Verification
- OTP Expiry
- Protected Routes
- Express Validator
- CORS Configuration

### 👤 User Profile
- Fetch logged-in user information
- Display Username & Email
- Logout functionality
- Protected user routes

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Nodemailer
- Cookie Parser
- Express Validator

---

# 📂 Project Structure

```
MERN_LOGIN_OTP_VIRTUAL
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
└── frontend
    └── virtualr
        ├── src
        ├── public
        └── vite.config.js
```

---

# 🔄 Authentication Flow

### Registration

```
User Registration
        │
        ▼
OTP Sent to Email
        │
        ▼
Enter OTP
        │
        ▼
OTP Verified
        │
        ▼
JWT Generated
        │
        ▼
User Logged In
```

### Login

```
Email + Password
        │
        ▼
OTP Sent to Email
        │
        ▼
Enter OTP
        │
        ▼
OTP Verified
        │
        ▼
JWT Generated
        │
        ▼
Dashboard
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register User |
| POST | `/api/auth/verify-otp` | Verify Registration OTP |
| POST | `/api/auth/login` | Login User |
| POST | `/api/auth/login-verify-otp` | Verify Login OTP |
| GET | `/api/auth/me` | Get Logged-in User |
| POST | `/api/auth/logout` | Logout User |

---

# 💡 Highlights

- ✅ MERN Stack Authentication
- ✅ Email OTP Verification
- ✅ Secure JWT Authentication
- ✅ HTTP-Only Cookie Authentication
- ✅ Protected Routes
- ✅ MongoDB Database
- ✅ Clean Folder Structure
- ✅ Responsive React UI
- ✅ Professional Authentication Flow

---

# 🔮 Future Improvements

- Forgot Password
- Reset Password
- Resend OTP
- Refresh Token
- Google Authentication
- GitHub Authentication
- Profile Picture Upload
- User Dashboard
- Account Settings
- Rate Limiting

---

# 👨‍💻 Author

**Sayantan Basu**

GitHub: **https://github.com/Sayantan2003-sys**

---

⭐ If you found this project useful, consider giving it a **Star** on GitHub!
