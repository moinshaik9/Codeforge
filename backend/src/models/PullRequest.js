const mongoose = require('mongoose');

const pullRequestSchema = new mongoose.Schema(
  {
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository', required: true },
    prNumber: { type: Number, required: true },
    title: { type: String, required: true },
    body: { type: String, default: '' },
    sourceBranch: { type: String, required: true },
    targetBranch: { type: String, required: true, default: 'main' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['open', 'merged', 'closed'], default: 'open' },
    reviewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    aiReviewSummary: { type: String, default: '' },
    diffSummary: {
      filesCount: { type: Number, default: 3 },
      additions: { type: Number, default: 45 },
      deletions: { type: Number, default: 12 }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('PullRequest', pullRequestSchema);
