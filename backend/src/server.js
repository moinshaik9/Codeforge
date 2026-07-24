const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const { initSocket } = require('./services/socketService');
const authRoutes = require('./routes/authRoutes');
const repoRoutes = require('./routes/repoRoutes');
const issueRoutes = require('./routes/issueRoutes');
const prRoutes = require('./routes/prRoutes');
const projectRoutes = require('./routes/projectRoutes');
const orgRoutes = require('./routes/orgRoutes');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const server = http.createServer(app);

// Security & Utility Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { message: 'Too many requests from this IP, please try again later.' }
});
app.use('/api/', apiLimiter);

// Initialize Socket.IO Engine
initSocket(server);

// API Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/repos', repoRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/pull-requests', prRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/organizations', orgRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'CodeForge API Engine',
    timestamp: new Date().toISOString(),
    dbConnected: mongoose.connection.readyState === 1
  });
});

// Central Error Handler
app.use((err, req, res, next) => {
  console.error('🔥 Server Error:', err.stack);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

// MongoDB Connection Handler (Non-blocking fallback for immediate dev startup)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codeforge';
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('⚡ Connected to MongoDB Atlas / Local Database'))
  .catch(() => console.log('⚠️ MongoDB not running locally. Running CodeForge in resilient zero-db demo mode.'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 CodeForge API Engine Live on http://localhost:${PORT}`);
  console.log(`🔌 WebSocket Server initialized on port ${PORT}`);
  console.log(`==================================================\n`);
});
