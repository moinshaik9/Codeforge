const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    targetType: { type: String, enum: ['Issue', 'PullRequest', 'Commit'], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    body: { type: String, required: true },
    reactions: [
      {
        emoji: String,
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);
