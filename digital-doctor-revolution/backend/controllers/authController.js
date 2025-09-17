const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const { pool } = require('../config/mysql');
const { mongoose } = require('../config/mongodb');

// Function to validate user input
const validateUserInput = (email, password) => {
  if (!validator.isEmail(email)) {
    throw new Error('Invalid email address');
  }
  if (!validator.isLength(password, { min: 8 })) {
    throw new Error('Password must be at least 8 characters long');
  }
};

// Register a new user
exports.register = async (req, res) => {
  try {
    const { email, password, firstName, lastName, role } = req.body;

    // Validate user input
    validateUserInput(email, password);

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert the new user into the database
    const [result] = await pool.execute(
      'INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, firstName, lastName, role || 'patient']
    );

    const userId = result.insertId;

    // Generate JWT token
    const token = jwt.sign(
      { userId, email, role: role || 'patient' },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    res.status(201).json({ message: 'User registered successfully', token });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ message: 'Failed to register user', error: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate user input
    validateUserInput(email, password);

    // Check if user exists
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];

    // Compare passwords
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    res.status(200).json({ message: 'Logged in successfully', token });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ message: 'Failed to login', error: error.message });
  }
};

// Forgot password
exports.forgotPassword = async (req, res) => {
    // Implementation for forgot password functionality
    res.status(501).json({ message: 'Forgot password functionality not implemented yet' });
};

// Reset password
exports.resetPassword = async (req, res) => {
    // Implementation for reset password functionality
    res.status(501).json({ message: 'Reset password functionality not implemented yet' });
};