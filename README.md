# Comment & Reply App

A simple full stack app where users can post comments and reply to them.

**Tech used:** React (Vite), Node.js, Express, MongoDB (Mongoose)

## Features

- Add a comment with your name
- Reply to any comment
- Replies show up under the comment they belong to
- All comments are stored as flat records in MongoDB and linked using `parentId`

## Folder Structure

```
comment-reply-app/
├── backend/
│   ├── models/
│   │   └── Comment.js
│   ├── routes/
│   │   └── comments.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Comment.jsx
│   │   │   ├── CommentForm.jsx
│   │   │   └── CommentList.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/
└── README.md
```

## MongoDB Setup

You can use either local MongoDB or MongoDB Atlas.

### Option 1: Local MongoDB

1. Install MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Start the MongoDB service (on Windows it usually runs automatically after install, otherwise run `mongod`)
3. Use this connection string in `.env`:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/commentApp
   ```

### Option 2: MongoDB Atlas

1. Create a free account at https://www.mongodb.com/atlas and create a free cluster
2. Under **Database Access**, add a user with a username and password
3. Under **Network Access**, add your IP (or `0.0.0.0/0` for testing)
4. Click **Connect > Drivers** and copy the connection string
5. Paste it in `.env` and replace the username/password:
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/commentApp
   ```

The `comments` collection gets created automatically when the first comment is added.

## Running the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder (you can copy `.env.example`):

```
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/commentApp
```

Start the server:

```bash
npm start
```

or with nodemon:

```bash
npm run dev
```

The server runs on `http://localhost:5001`. You should see `Connected to MongoDB` in the terminal.

## Running the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in the browser. Make sure the backend is running first.

## API Endpoints

### POST `/api/comments`

Adds a new comment or a reply.

Request body:
```json
{
  "username": "Megha",
  "text": "This is a comment",
  "parentId": null
}
```

For a reply, `parentId` is the `_id` of the comment being replied to.

### GET `/api/comments`

Returns all comments from the database.

```json
[
  {
    "_id": "6754a1c2e4b0a1b2c3d4e5f6",
    "username": "Megha",
    "text": "This is a comment",
    "parentId": null
  },
  {
    "_id": "6754a1d8e4b0a1b2c3d4e5f7",
    "username": "Aman",
    "text": "This is a reply",
    "parentId": "6754a1c2e4b0a1b2c3d4e5f6"
  }
]
```

## How replies work

Every comment (and reply) is saved in the same `comments` collection. Top level comments have `parentId: null`. A reply stores the `_id` of its parent comment in `parentId`. On the frontend, the comments with `parentId === null` are shown first, and for each one the replies are found by filtering comments whose `parentId` matches its `_id`.

```
Megha: This is a comment
 └── Aman: This is a reply
```

## Screenshots

### Adding a comment
![Adding a comment](screenshots/add-comment.png)

### Replying to a comment
![Replying to a comment](screenshots/reply-comment.png)

### Comments with replies
![Comments with replies](screenshots/comments-with-replies.png)
