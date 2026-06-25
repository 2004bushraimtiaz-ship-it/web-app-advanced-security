const express = require('express');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');

const app = express();
app.use(express.json());

// ✅ FIX 3: Helmet — sets all security headers automatically
// Fixes: Missing CSP, X-Frame-Options, CORS misconfiguration
app.use(helmet());

// In-memory user store (replace with real DB in production)
const users = [];
const SECRET_KEY = 'mySecretKey2026';

// =============================================
// REGISTER ROUTE
// =============================================
app.post('/register', async (req, res) => {
  const { email, password } = req.body;

  // ✅ FIX 1: Input Validation using validator.js
  // Fixes: SQL Injection, XSS — rejects malformed/malicious input
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  // Check if email already registered
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  // ✅ FIX 2: Password Hashing with bcrypt
  // Fixes: Plaintext password storage — password is hashed before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword  // stored as bcrypt hash, never plaintext
  };
  users.push(newUser);

  res.status(201).json({ message: 'User registered successfully' });
});

// =============================================
// LOGIN ROUTE
// =============================================
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // ✅ FIX 1: Input Validation
  // SQL Injection payload like ' OR 1=1-- fails isEmail() check
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Find user
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // ✅ FIX 2: Compare against bcrypt hash (never compare plaintext)
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // ✅ FIX 3: JWT Token — signed, expiring session token
  // Fixes: No authentication mechanism after login
  const token = jwt.sign(
    { id: user.id, email: user.email },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  res.json({ message: 'Login successful', token });
});

// =============================================
// PROTECTED ROUTE — requires valid JWT token
// =============================================
app.get('/profile', (req, res) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }

  // Expected format: "Bearer <token>"
  const token = authHeader.split(' ')[1];

  // ✅ FIX 3: Verify JWT token — rejects tampered or expired tokens
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    res.json({
      message: 'Access granted',
      user: { id: decoded.id, email: decoded.email }
    });
  });
});

// =============================================
// START SERVER
// =============================================
app.listen(3001, () => {
  console.log('✅ Secure app running on http://localhost:3001');
  console.log('📌 Routes: POST /register | POST /login | GET /profile');
});
