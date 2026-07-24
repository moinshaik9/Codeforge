const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    name: { type: String, default: '' },
    role: {
      type: String,
      enum: ['Developer', 'Organization Admin', 'Platform Admin'],
      default: 'Developer'
    },
    avatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    coverImage: {
      type: String,
      default: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    },
    bio: { type: String, default: 'Full-stack software developer passionate about open source and AI tools.' },
    location: { type: String, default: 'San Francisco, CA' },
    website: { type: String, default: 'https://codeforge.dev' },
    skills: { type: [String], default: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Tailwind', 'Docker'] },
    socialLinks: {
      github: { type: String, default: '' },
      twitter: { type: String, default: '' },
      linkedin: { type: String, default: '' }
    },
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    badges: [{
      id: String,
      title: String,
      description: String,
      icon: String,
      earnedAt: { type: Date, default: Date.now }
    }],
    streakDays: { type: Number, default: 14 },
    twoFactorEnabled: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
