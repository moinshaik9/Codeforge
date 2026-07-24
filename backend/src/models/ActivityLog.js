const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true }, // e.g., 'commit', 'create_repo', 'open_pr', 'close_issue'
    details: { type: String, required: true },
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository' },
    count: { type: Number, default: 1 },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActivityLog', activityLogSchema);
