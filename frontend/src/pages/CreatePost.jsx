import { useState } from "react";
import API from "../api";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, content };
      // include authorName if user not logged in
      const storedUser = localStorage.getItem('user');
      if (!localStorage.getItem('token') && storedUser){
        try{ payload.authorName = JSON.parse(storedUser).username }catch(e){}
      }
      const res = await API.post('/posts', payload);
      if (res?.data) {
        alert('Post created!')
      } else {
        alert('Post created (no response body)')
      }
      setTitle("");
      setContent("");
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.error || 'Error creating post');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-secondary p-6 rounded-xl shadow-lg mt-8">
      <h2 className="text-2xl font-bold mb-4 text-accent">Create Post</h2>
      <form onSubmit={handleCreate} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 rounded-lg bg-dark border border-gray-600"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          className="w-full p-2 rounded-lg bg-dark border border-gray-600"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
        />
        <button type="submit" className="w-full bg-accent text-light p-2 rounded-lg hover:bg-primary">
          Publish
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
