require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');

const app = express();
const PORT = parseInt(process.env.PORT || '5000');

// In-memory store for demo mode
global.inMemoryStore = {
  users: [],
  posts: [
    {
      _id: 'demo1',
      title: 'Welcome to Forum (Demo Mode)',
      content: 'This is a demo post. The app is running without MongoDB.',
      authorName: 'Demo User',
      createdAt: new Date().toISOString(),
      comments: [],
      likes: []
    }
  ]
};

// Middleware
// Middleware
app.use(morgan('dev'));
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-url.com'] // Replace with your frontend URL
    : true,
  credentials: true
}));
app.use(express.json());

// Add error handling early
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something broke!' });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/posts/:postId/comments', commentRoutes);

// Generic route
app.get('/', (req, res) => res.json({ ok: true }));

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server without waiting for MongoDB
const server = app.listen(PORT, () => {
  console.log(`
🚀 Server started successfully:
   - URL: http://localhost:${PORT}
   - API: http://localhost:${PORT}/api
   - Mode: Development
  `);
});

// Try to connect to MongoDB in the background
if (process.env.MONGODB_URI) {
  connectDB(process.env.MONGODB_URI)
    .then(connected => {
      if (connected) {
        console.log('✅ MongoDB connected successfully');
      }
    })
    .catch(err => {
      console.log('⚠️ Running in demo mode - MongoDB connection failed');
    });
} else {
  console.log('⚠️ Running in demo mode - No MongoDB URI provided');
}
