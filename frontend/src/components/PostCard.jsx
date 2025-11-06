import { Link } from 'react-router-dom'

function timeAgo(iso){
  const d = new Date(iso); const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff/60000);
  if(mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins/60);
  if(hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs/24)}d`;
}

const PostCard = ({ post }) => {
  return (
    <article className="bg-gradient-to-b from-dark/70 to-dark/60 border border-gray-800 p-5 rounded-2xl shadow-xl hover:scale-[1.01] transition-transform">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-light">{post.title}</h3>
          <div className="text-sm text-gray-400 mt-1">by {post.authorName || post.author?.username} • {timeAgo(post.createdAt)}</div>
        </div>
        <div className="text-sm text-gray-400">{(post.likes || []).length} ❤️</div>
      </div>

      <p className="mt-3 text-gray-200 line-clamp-3">{post.content}</p>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          {(post.tags || []).map(t => (
            <span key={t} className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded-full">{t}</span>
          ))}
        </div>
        <Link to={`/post/${post._id}`} className="text-sm text-accent font-medium">Open →</Link>
      </div>
    </article>
  )
}

export default PostCard
