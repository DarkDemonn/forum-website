const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    console.log('Running in demo mode - no MongoDB URI provided');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000 // 5 second timeout
    });
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (error) {
    console.log('❌ MongoDB connection failed:', error.message);
    console.log('🔄 Running in demo mode with in-memory data');
    return false;
  }
}

module.exports = connectDB;
