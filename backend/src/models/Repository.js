const mongoose = require('mongoose');

const repositorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null },
    description: { type: String, default: 'Production-grade repository powered by CodeForge Git Engine.' },
    isPrivate: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    defaultBranch: { type: String, default: 'main' },
    starsCount: { type: Number, default: 0 },
    forksCount: { type: Number, default: 0 },
    watchersCount: { type: Number, default: 1 },
    stars: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    watchers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    languages: [
      {
        name: { type: String, required: true },
        percentage: { type: Number, required: true }
      }
    ],
    license: { type: String, default: 'MIT' },
    topics: { type: [String], default: ['developer-platform', 'react', 'node', 'collaboration'] },
    readmeContent: {
      type: String,
      default: `# Welcome to CodeForge Repository\n\nThis repository is managed with CodeForge - the Next-Generation Developer Collaboration Platform.\n\n## Features\n- Embedded Monaco Code Editor\n- AI Code Reviews & PR Generators\n- Real-time Team Collaboration\n- Interactive Kanban Boards`
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Repository', repositorySchema);
