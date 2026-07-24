const mongoose = require('mongoose');

const commitSchema = new mongoose.Schema(
  {
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository', required: true },
    branch: { type: String, default: 'main' },
    sha: { type: String, required: true },
    message: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    additions: { type: Number, default: 12 },
    deletions: { type: Number, default: 3 },
    filesChanged: [
      {
        filename: String,
        status: { type: String, enum: ['added', 'modified', 'deleted'], default: 'modified' },
        additions: Number,
        deletions: Number,
        patch: String
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Commit', commitSchema);
