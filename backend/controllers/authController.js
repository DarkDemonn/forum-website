const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
  const { username, email, password } = req.body;
  
  // Detailed validation
  if (!username || !email || !password) {
    return res.status(400).json({ 
      error: `Please provide ${[
        !username && 'username',
        !email && 'email',
        !password && 'password'
      ].filter(Boolean).join(', ')}`
    });
  }

  try {
    // Check if user exists with more specific error
    const existingByEmail = await User.findOne({ email });
    if (existingByEmail) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const existingByUsername = await User.findOne({ username });
    if (existingByUsername) {
      return res.status(400).json({ error: 'Username already taken' });
    }

    // Create new user
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const user = new User({ username, email, passwordHash });
    await user.save();

    // Generate token and return user data
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev');
    
    res.status(201).json({ 
      token, 
      user: { 
        id: user._id, 
        username: user.username, 
        email: user.email 
      }
    });
  } catch (err) {
    console.error('Registration error:', err);
    // Check for MongoDB specific errors
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev');
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};