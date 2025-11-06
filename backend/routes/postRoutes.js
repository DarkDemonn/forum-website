const express = require('express');
const router = express.Router();
const postCtrl = require('../controllers/postController');

// public list
router.get('/', postCtrl.list);
// create is public to allow quick demo posts (authorName is optional)
router.post('/', postCtrl.create);
router.get('/:id', postCtrl.get);

module.exports = router;
