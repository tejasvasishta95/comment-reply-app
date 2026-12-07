import { useEffect, useState } from 'react'
import axios from 'axios'
import CommentForm from './components/CommentForm'
import CommentList from './components/CommentList'

const API = 'http://localhost:5001/api/comments'

function App() {
  const [comments, setComments] = useState([])

  const getComments = async () => {
    try {
      const res = await axios.get(API)
      setComments(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getComments()
  }, [])

  const addComment = async (username, text, parentId = null) => {
    try {
      await axios.post(API, { username, text, parentId })
      getComments()
    } catch (err) {
      console.log(err)
      alert('Could not post comment')
    }
  }

  return (
    <div className="container">
      <h1>Comments</h1>
      <CommentForm onSubmit={addComment} />
      <CommentList comments={comments} onReply={addComment} />
    </div>
  )
}

export default App
