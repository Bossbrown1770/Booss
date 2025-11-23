# Deployment Guide for Render

## Prerequisites

1. MongoDB database (MongoDB Atlas recommended for production)
2. Render account

## Environment Variables

Set the following environment variables in your Render dashboard:

- `PORT`: Server port (Render will set this automatically, but you can override)
- `MONGO_URI`: Your MongoDB connection string (e.g., `mongodb+srv://user:pass@cluster.mongodb.net/dieulimbodecor`)
- `JWT_SECRET`: A strong random string for JWT token signing (generate a secure random string)
- `FRONTEND_URL`: Your Render service URL (e.g., `https://your-app.onrender.com`) - optional, defaults to allowing all origins
- `NODE_ENV`: Set to `production`

## Local Development Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/dieulimbodecor
JWT_SECRET=your-secret-key-here-change-in-production
FRONTEND_URL=http://localhost:5173
```

Create a `.env` file in the root for Vite (or use the same one):

```
VITE_API_URL=http://localhost:5000
```

## Deployment Steps

1. Push your code to GitHub/GitLab/Bitbucket
2. In Render dashboard, create a new Web Service
3. Connect your repository
4. Use these settings:
   - **Build Command**: `npm install && cd server && npm install && cd .. && npm run build`
   - **Start Command**: `cd server && npm start`
   - **Environment**: Node
5. Add all the environment variables listed above
6. Deploy!

## Important Notes

- The frontend is built and served from the backend server
- **Uploaded files are stored directly in MongoDB** - Files are stored as binary data in the database, making them persistent across deployments. This is perfect for Render's ephemeral filesystem.
- The API and frontend are served from the same origin, so CORS should work correctly
- To access uploaded files, use the API endpoint: `GET /api/media/:id` (requires authentication)

