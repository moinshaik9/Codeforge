const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema(
  {
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository', required: true },
    name: { type: String, required: true },
    commitSha: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
    isProtected: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Branch', branchSchema);
