const Post = require('../models/Post');
const mongoose = require('mongoose');

// In-memory fallback store used when no MongoDB URI is configured.
let memoryPosts = [
  {
    _id: 'm1',
    title: 'Welcome to ForumX (demo)',
    content: 'This is a demo post stored in-memory. Connect a MongoDB URI to persist data.',
    authorName: 'System',
    comments: [],
    likes: [],
    createdAt: new Date().toISOString()
  }
]

function usingDB(){
  try { return mongoose.connection && mongoose.connection.readyState === 1 } catch(e){ return false }
}

// expose memoryPosts for other modules (comment controller) in dev-mode
try{ global.__MEMORY_POSTS__ = memoryPosts }catch(e){}

exports.list = async (req, res) => {
  if (usingDB()){
    const posts = await Post.find().sort({ createdAt: -1 });
    return res.json(posts);
  }
  // return memory posts (sorted)
  const sorted = [...memoryPosts].sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt))
  res.json(sorted);
};

exports.create = async (req, res) => {
  const { title, content, authorName } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  if (usingDB()){
    const post = new Post({ title, content, author: req.user?._id, authorName: req.user?.username || authorName });
    await post.save();
    return res.json(post);
  }

  // Memory fallback
  const newPost = {
    _id: `m${Date.now()}`,
    title,
    content,
    authorName: req.user?.username || authorName || 'Guest',
    comments: [],
    likes: [],
    createdAt: new Date().toISOString()
  }
  memoryPosts.push(newPost);
  res.json(newPost);
};

exports.get = async (req, res) => {
  if (usingDB()){
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Not found' });
    return res.json(post);
  }
  const p = memoryPosts.find(x => x._id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
};
