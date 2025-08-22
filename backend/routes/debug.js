const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Get database stats
router.get('/db-stats', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    
    res.json({
      message: 'Database connection successful',
      totalUsers: userCount,
      users: users,
      databaseName: 'registration_db',
      collectionName: 'users'
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Database connection failed', 
      error: error.message 
    });
  }
});

module.exports = router;