const express = require('express');
const router  = express.Router();

// GET /
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Welcome to we-node-project API!',
    version: '1.0.0',
    endpoints: {
      home:  'GET /',
      users: 'GET /users',
    },
  });
});

module.exports = router;
