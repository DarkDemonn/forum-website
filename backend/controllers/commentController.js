const Post = require('../models/Post');
const mongoose = require('mongoose');

let memoryPosts = [];
try { if (global.__MEMORY_POSTS__) memoryPosts = global.__MEMORY_POSTS__ } catch(e){}
global.__MEMORY_POSTS__ = memoryPosts;

function usingDB(){
  try { return mongoose.connection && mongoose.connection.readyState === 1 } catch(e){ return false }
}

exports.add = async (req, res) => {
  const content = req.body.content;
  if (!content) return res.status(400).json({ error: 'Content required' });

  if (usingDB()){
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ error: 'Not found' });
    post.comments.push({ author: req.user?._id, authorName: req.user?.username, content });
    await post.save();
    return res.json(post);
  }

  const post = memoryPosts.find(p => p._id === req.params.postId);
  if (!post) return res.status(404).json({ error: 'Not found' });
  const newComment = { _id: `c${Date.now()}`, content, authorName: req.user?.username || 'Guest', createdAt: new Date().toISOString() };
  post.comments.push(newComment);
  res.json(post);
};
