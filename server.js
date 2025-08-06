import express from 'express';
import { google } from 'googleapis';
import cors from 'cors';
import multer from 'multer';
import 'dotenv/config';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// CORS configuration for Vercel frontend
app.use(cors({
  origin: [
    'https://login-learning-platform.vercel.app',
    'https://login-learning-platform-*.vercel.app', // Preview deployments
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175'
  ],
  credentials: true
}));

app.use(express.json());

// Google Drive authentication setup
console.log('🔧 Setting up Google Drive authentication...');

const auth = new google.auth.GoogleAuth({
  credentials: {
    type: "service_account",
    project_id: process.env.GOOGLE_PROJECT_ID || "platformlogin",
    private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID || "f455d2b0844a2bcedfe4dca0869e74f5f90b1fb7",
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n') || 
      "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDS9DPr9sTeKWLf\nGrCgTNG2i6o1Bg4XGLVPxgmf4Ye1kLbCotysSNKjWjuGiCbZqGfdK9bkgZk/1/TL\nHvwyb2UmhQPCUJ0A0em08CB4mVm0ev12cCPVA4Ks3ObPa7Mp/rEcX1dL8SJcF+I7\ntFRFVgiJAdUuRcBKA35638FqY5xMuqXf0FV178NJvXBYK1hHnJX1poI9690Z2Jo1\npK+P8042r9GfoqOLr2Z+t18PaWse3Ya94LdK0VKe+MvLyF5OHhRxYwU/HkKUJByY\nacPJC8RtTNLGmBLHIkWZQ+fj7p7874zb1Frw4OthmXggXB+BJNFjeebFwDplxplT\n7hguu6ZNAgMBAAECggEAGanSwo3n9P0E8GO6AW5cWZWpHxU9qT/8wsKIEOFqK0Ol\nMDg0RL4BPhUv8QBm9Ytqw08zhTi3pjrapv+CLwLiqxGQPah+w5jx6V/gHHA0NeL\ni+6S4AsIHokrMn2wM1eEQBGLOGESpIXVTx0eNBHbgkts81mnTc8aAnnDznJleoybM\nwuLEuCz1YhDt1LCqfREFDLFBIXMjd0WZmT3/gT9OXantAdMl+J0BDCTYx8oCZ23\nvCsT1/RPci6bDLABiLtDPoZZv+y2xI2N55Sge6XVnvRZz4WMqQPIRva/PkiYXI7w9\nnN592rdi2pOPCZ3426pUtThNBd1IRzGeCTpR5cWTUwKBgQD1uYhNB/z1aCPVg7mu\ne63HzuZDWb+MVAP9HNVVwvq3nTGHXjQvykrVHnbzEWudvWy0Bc6sjZK5q4JCVl+/\nFW8zUbc0CWVqW7syWHlgg3tIx5iaQq9hFPbnG/ZBdJP/aNBwGdVzLcV8EfLN4tqQ\n4qzfTQ1s8oYbln0WL3m2np9bwKBgQDbxnN0/05Cc8sLmopyGfPBzdIRBxag6hNV\njhXKQpI0ea9wKxbaxNWsEeSXqVOeT2LrWa5oQBxUYeaBIgqHrueH/ZF9XUP3hgBt\ntSJBd2Xr5pRag19SYHJng7vydbN4ctmGts7HA9Nu8szDmcrg/uWIUvspH9ssujU5\nD/ZKbLuyAwKBgQDdSjShiqwYJaz/wB0cMW2TH5Tm2pBSQ+0eNzU4gttfOEU+b2v4\nDenOfB0LUYjlCY43oXM6mlSkuPwZ2cdoQllekhy21C9s1SeEc4D7le0U4gtgAOYI\nO+UOxHPFBsOxpCbyjZFYpMPQtClBmSbUjA67Gp0YnGCBvxk0ICcFG4RsKQKBgDko\n2xyBzkPgQ93nurxEXa55Lnp5QnxlhNPKmYY6XDD7pTmqUZbo1LNg3v3yycbxjR\nAVhh3DxiHgZV6TEy30ryOyXE3QmCk5f09Uzblemmn1eXYpzEQnpCnpXlA/YWFMW\nglIZCHQTVo9rKkzCxKfz4+fs5KV8HBSFhn+2GN+B8rAoGANqEaO7UaBQ5LvFQtDpQW\nH0xs4ZaDd6n3ehPP9o4Sd/K7XsiVFeoWcjGWNwgdMCixcEmpF071WA4PDuhZKPP0\ncD5WO3Nsbtz71kT0cppmJ3OYo2uTIph+k9L5NDczbxTVAAuFexOWFg//yoJmHG5Z\nLR0OLK0ERTmS4oaTklsBb6E=\n-----END PRIVATE KEY-----\n",
    client_email: process.env.GOOGLE_CLIENT_EMAIL || "login-learning-drive@platformlogin.iam.gserviceaccount.com",
    client_id: process.env.GOOGLE_CLIENT_ID || "107399321795559875622",
    auth_uri: "https://accounts.google.com/o/oauth2/auth",
    token_uri: "https://oauth2.googleapis.com/token",
    auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
    client_x509_cert_url: `https://www.googleapis.com/robot/v1/metadata/x509/${encodeURIComponent(process.env.GOOGLE_CLIENT_EMAIL || "login-learning-drive@platformlogin.iam.gserviceaccount.com")}`,
    universe_domain: "googleapis.com"
  },
  scopes: ['https://www.googleapis.com/auth/drive']
});

const drive = google.drive({ version: 'v3', auth });
const DRIVE_ID = process.env.GOOGLE_DRIVE_FOLDER_ID || '0AAMvBF62LaLyUk9PVA';

console.log('✅ Google Drive setup complete');
console.log('📧 Service Account:', process.env.GOOGLE_CLIENT_EMAIL || "login-learning-drive@platformlogin.iam.gserviceaccount.com");
console.log('📁 Shared Drive ID:', DRIVE_ID);

// =====================
// API ENDPOINTS
// =====================

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK',
    service: 'Google Drive API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    service: 'Google Drive API Server',
    timestamp: new Date().toISOString()
  });
});

// List files in a folder
app.get('/api/drive/list', async (req, res) => {
  try {
    const { folderId, orderBy = 'modifiedTime desc' } = req.query;
    
    console.log('📂 Listing files in folder:', folderId);
    
    const response = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: 'files(id, name, mimeType, size, createdTime, modifiedTime, webViewLink, parents)',
      orderBy: orderBy,
      supportsAllDrives: true,
      includeItemsFromAllDrives: true,
      corpora: 'drive',
      driveId: DRIVE_ID
    });

    console.log(`✅ Found ${response.data.files?.length || 0} files`);
    res.json(response.data.files || []);
    
  } catch (error) {
    console.error('❌ Error listing files:', error);
    res.status(500).json({ 
      error: error.message,
      type: 'GoogleDriveListError'
    });
  }
});

// Create folder
app.post('/api/drive/create-folder', async (req, res) => {
  try {
    const { name, parentId } = req.body;
    
    console.log('📁 Creating folder:', name);
    
    const fileMetadata = {
      name: name,
      mimeType: 'application/vnd.google-apps.folder',
      parents: [parentId || DRIVE_ID]
    };
    
    const response = await drive.files.create({
      requestBody: fileMetadata,
      fields: 'id, name, parents, webViewLink',
      supportsAllDrives: true
    });
    
    console.log('✅ Folder created:', response.data.id);
    res.json(response.data);
    
  } catch (error) {
    console.error('❌ Error creating folder:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create course structure (multiple folders)
app.post('/api/drive/create-course-structure', async (req, res) => {
  try {
    const { courseTitle, company } = req.body;
    
    console.log('🏗️ Creating course structure for:', courseTitle);
    
    // Create main course folder
    const mainFolder = await drive.files.create({
      requestBody: {
        name: `[${company?.toUpperCase() || 'LOGIN'}] ${courseTitle}`,
        mimeType: 'application/vnd.google-apps.folder',
        parents: [DRIVE_ID]
      },
      fields: 'id, name, webViewLink',
      supportsAllDrives: true
    });
    
    // Create subfolders
    const subfolders = ['📚 คอร์สเรียน', '🎯 โปรเจค'];
    const createdSubfolders = [];
    
    for (const folderName of subfolders) {
      const subfolder = await drive.files.create({
        requestBody: {
          name: folderName,
          mimeType: 'application/vnd.google-apps.folder',
          parents: [mainFolder.data.id]
        },
        fields: 'id, name, webViewLink',
        supportsAllDrives: true
      });
      createdSubfolders.push(subfolder.data);
    }
    
    console.log('✅ Course structure created');
    res.json({
      mainFolder: mainFolder.data,
      subfolders: createdSubfolders
    });
    
  } catch (error) {
    console.error('❌ Error creating course structure:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create topic folder
app.post('/api/drive/create-topic-folder', async (req, res) => {
  try {
    const { topicTitle, parentFolderId, courseId } = req.body;
    
    console.log('📝 Creating topic folder:', topicTitle);
    
    const response = await drive.files.create({
      requestBody: {
        name: `🔧 ${topicTitle}`,
        mimeType: 'application/vnd.google-apps.folder',
        parents: [parentFolderId || DRIVE_ID]
      },
      fields: 'id, name, webViewLink',
      supportsAllDrives: true
    });
    
    console.log('✅ Topic folder created:', response.data.id);
    res.json(response.data);
    
  } catch (error) {
    console.error('❌ Error creating topic folder:', error);
    res.status(500).json({ error: error.message });
  }
});

// Upload file
app.post('/api/drive/upload', upload.single('file'), async (req, res) => {
  try {
    const { folderId, fileName } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ error: 'No file provided' });
    }
    
    console.log('📤 Uploading file:', fileName || file.originalname);
    
    const fileMetadata = {
      name: fileName || file.originalname,
      parents: [folderId || DRIVE_ID]
    };
    
    const media = {
      mimeType: file.mimetype,
      body: Readable.from(file.buffer)
    };
    
    const response = await drive.files.create({
      requestBody: fileMetadata,
      media: media,
      fields: 'id, name, size, mimeType, webViewLink',
      supportsAllDrives: true
    });
    
    console.log('✅ File uploaded:', response.data.id);
    res.json(response.data);
    
  } catch (error) {
    console.error('❌ Error uploading file:', error);
    res.status(500).json({ error: error.message });
  }
});

// Simple upload (form data)
app.post('/api/drive/simple-upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    const { targetFolderId } = req.body;
    
    if (!file) {
      return res.status(400).json({ error: 'No file provided' });
    }
    
    console.log('📤 Simple upload:', file.originalname);
    
    const response = await drive.files.create({
      requestBody: {
        name: file.originalname,
        parents: [targetFolderId || DRIVE_ID]
      },
      media: {
        mimeType: file.mimetype,
        body: Readable.from(file.buffer)
      },
      fields: 'id, name, size, mimeType, webViewLink',
      supportsAllDrives: true
    });
    
    console.log('✅ File uploaded:', response.data.id);
    res.json(response.data);
    
  } catch (error) {
    console.error('❌ Error in simple upload:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete file/folder
app.delete('/api/drive/delete-folder', async (req, res) => {
  try {
    const { folderId } = req.body;
    
    if (!folderId) {
      return res.status(400).json({ error: 'Folder ID required' });
    }
    
    console.log('🗑️ Deleting folder:', folderId);
    
    await drive.files.delete({
      fileId: folderId,
      supportsAllDrives: true
    });
    
    console.log('✅ Folder deleted');
    res.json({ success: true, deleted: folderId });
    
  } catch (error) {
    console.error('❌ Error deleting folder:', error);
    res.status(500).json({ error: error.message });
  }
});

// For Readable stream
import { Readable } from 'stream';

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log('=================================');
  console.log(`🚀 Google Drive API Server`);
  console.log(`📍 Running on port ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('=================================');
});