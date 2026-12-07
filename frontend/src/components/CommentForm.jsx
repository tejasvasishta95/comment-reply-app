import { useState } from 'react'

function CommentForm({ onSubmit }) {
  const [username, setUsername] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim() || !text.trim()) {
      alert('Please fill both fields')
      return
    }
    await onSubmit(username, text)
    setUsername('')
    setText('')
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <textarea
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  )
}

export default CommentForm
