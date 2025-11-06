const CommentSection = ({ comments = [] }) => {
  return (
    <div className="mt-4">
      {comments.map(c => (
        <div key={c._id} className="mt-2 p-3 bg-dark rounded-lg">
          <p className="text-gray-200">{c.content}</p>
          <p className="text-xs text-gray-400">by {c.authorName || 'Anonymous'}</p>
        </div>
      ))}
    </div>
  )
}

export default CommentSection
