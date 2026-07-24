const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository', required: true },
    issueNumber: { type: Number, required: true },
    title: { type: String, required: true },
    body: { type: String, default: '' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    labels: { type: [String], default: ['bug', 'enhancement'] },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    milestone: { type: String, default: 'v1.0.0 Release' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);
