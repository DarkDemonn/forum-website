const express = require('express');
const router = express.Router({ mergeParams: true });
const commentCtrl = require('../controllers/commentController');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, commentCtrl.add);

module.exports = router;
