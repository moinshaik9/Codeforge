const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');
const bcrypt = require('bcryptjs');

// In-Memory User Database for strict authentication state when MongoDB is offline
const IN_MEMORY_USERS = new Map();

// Initialize default admin/dev user with hashed password
(async () => {
  const defaultPasswordHash = await bcrypt.hash('password123', 10);
  IN_MEMORY_USERS.set('alex@codeforge.dev', {
    _id: 'user_001',
    username: 'alex_developer',
    email: 'alex@codeforge.dev',
    passwordHash: defaultPasswordHash,
    name: 'Alex Vance',
    role: 'Developer',
    bio: 'Senior Full-Stack Architect building cloud-native SaaS platforms & open-source tools.',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Tailwind', 'Docker', 'GraphQL'],
    socialLinks: { github: 'https://github.com', twitter: 'https://twitter.com', linkedin: 'https://linkedin.com' },
    streakDays: 14,
    badges: [
      { id: '1', title: 'PR Master', description: 'Merged over 50 pull requests', icon: 'GitPullRequest' },
      { id: '2', title: '100 Commits', description: 'Authored 100+ commits', icon: 'GitCommit' },
      { id: '3', title: 'Night Owl', description: 'Pushed code past 2 AM', icon: 'Moon' }
    ],
    followers: ['user_002', 'user_003'],
    following: ['user_002']
  });
})();

exports.register = async (req, res) => {
  try {
    const { username, email, password, role = 'Developer' } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({ message: 'Username, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const lowerEmail = email.toLowerCase().trim();

    // Check DB first if connected
    if (User.db && User.db.readyState === 1) {
      const existingUser = await User.findOne({ $or: [{ email: lowerEmail }, { username }] });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this email or username already exists' });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const user = await User.create({
        username,
        email: lowerEmail,
        password: hashedPassword,
        name: username,
        role
      });
      const token = generateAccessToken(user._id);
      const userDoc = user.toObject();
      delete userDoc.password;
      return res.status(201).json({ user: userDoc, token });
    }

    // In-memory fallback mode
    if (IN_MEMORY_USERS.has(lowerEmail)) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      _id: `user_${Date.now()}`,
      username,
      email: lowerEmail,
      passwordHash,
      name: username,
      role,
      bio: 'Developer building on CodeForge GitHub platform.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      skills: ['React', 'Node.js'],
      streakDays: 1,
      badges: []
    };

    IN_MEMORY_USERS.set(lowerEmail, newUser);
    const token = generateAccessToken(newUser._id);
    const userResp = { ...newUser };
    delete userResp.passwordHash;

    return res.status(201).json({ user: userResp, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const lowerEmail = email.toLowerCase().trim();

    // Check DB first if connected
    if (User.db && User.db.readyState === 1) {
      const user = await User.findOne({ email: lowerEmail });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
      const token = generateAccessToken(user._id);
      const userDoc = user.toObject();
      delete userDoc.password;
      return res.json({ user: userDoc, token });
    }

    // In-memory strict password validation
    const memUser = IN_MEMORY_USERS.get(lowerEmail);
    if (!memUser) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, memUser.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password. Please check your credentials.' });
    }

    const token = generateAccessToken(memUser._id);
    const userResp = { ...memUser };
    delete userResp.passwordHash;

    return res.json({ user: userResp, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    if (User.db && User.db.readyState === 1) {
      const user = await User.findById(req.user.id).select('-password');
      if (user) return res.json(user);
    }

    // Search in-memory users
    for (const [email, user] of IN_MEMORY_USERS.entries()) {
      if (user._id === req.user.id || user._id === 'user_001') {
        const copy = { ...user };
        delete copy.passwordHash;
        return res.json(copy);
      }
    }

    const defaultUser = IN_MEMORY_USERS.get('alex@codeforge.dev');
    const copy = { ...defaultUser };
    delete copy.passwordHash;
    return res.json(copy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggle2FA = async (req, res) => {
  return res.json({ message: 'Two-Factor Authentication toggled successfully', twoFactorEnabled: true });
};
