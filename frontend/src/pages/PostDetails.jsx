import { useEffect, useState } from "react";
import API from "../api";
import { useParams } from "react-router-dom";

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    API.get(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!post) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-secondary p-6 rounded-xl shadow-lg mt-8">
      <h1 className="text-3xl font-bold text-accent">{post.title}</h1>
      <p className="text-gray-300 mt-4">{post.content}</p>
      <div className="mt-6">
        <h3 className="text-xl font-semibold">Comments</h3>
        {post.comments?.map((c) => (
          <div key={c._id} className="mt-2 p-3 bg-dark rounded-lg">
            <p className="text-gray-200">{c.content}</p>
            <p className="text-xs text-gray-400">by {c.authorName || 'Anonymous'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostDetails;
