import Comment from './Comment'

function CommentList({ comments, onReply }) {
  // only top level ones here, replies are handled inside Comment
  const topLevel = comments.filter((c) => c.parentId === null)

  if (topLevel.length === 0) {
    return <p className="empty">No comments yet.</p>
  }

  return (
    <div className="comment-list">
      {topLevel.map((c) => (
        <Comment key={c._id} comment={c} allComments={comments} onReply={onReply} />
      ))}
    </div>
  )
}

export default CommentList
