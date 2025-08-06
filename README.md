# Google Drive API Server

External Express.js server for Login Learning Platform's Google Drive integration.

## 🚀 Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your Google Service Account credentials:
```bash
cp .env.example .env
# Edit .env with your actual credentials
```

3. Start the server:
```bash
npm start
```

## 📡 API Endpoints

- `GET /` - Health check
- `GET /health` - Health status
- `GET /api/drive/list` - List files in folder
- `POST /api/drive/create-folder` - Create new folder
- `POST /api/drive/create-course-structure` - Create course folder structure
- `POST /api/drive/create-topic-folder` - Create topic folder
- `POST /api/drive/upload` - Upload file
- `POST /api/drive/simple-upload` - Simple file upload
- `DELETE /api/drive/delete-folder` - Delete folder

## 🌐 Deployment

This server is designed to be deployed on [Render.com](https://render.com) for free hosting.

## 🔒 Environment Variables

Required environment variables:
- `GOOGLE_PROJECT_ID`
- `GOOGLE_PRIVATE_KEY_ID`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_CLIENT_EMAIL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_DRIVE_FOLDER_ID`
- `PORT` (optional, defaults to 3001)