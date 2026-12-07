import { useState } from 'react'

function Comment({ comment, allComments, onReply }) {
  const [showReply, setShowReply] = useState(false)
  const [name, setName] = useState('')
  const [replyText, setReplyText] = useState('')

  const replies = allComments.filter((c) => c.parentId === comment._id)

  const submitReply = async (e) => {
    e.preventDefault()
    if (!name.trim() || !replyText.trim()) {
      alert('Please fill both fields')
      return
    }
    await onReply(name, replyText, comment._id)
    setName('')
    setReplyText('')
    setShowReply(false)
  }

  return (
    <div className="comment">
      <p>
        <strong>{comment.username}:</strong> {comment.text}
      </p>
      <button className="reply-btn" onClick={() => setShowReply(!showReply)}>
        {showReply ? 'Cancel' : 'Reply'}
      </button>

      {showReply && (
        <form className="reply-form" onSubmit={submitReply}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button type="submit">Reply</button>
        </form>
      )}

      {replies.length > 0 && (
        <div className="replies">
          {replies.map((r) => (
            <Comment key={r._id} comment={r} allComments={allComments} onReply={onReply} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Comment
