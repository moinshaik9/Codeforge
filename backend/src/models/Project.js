const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['To Do', 'In Progress', 'In Review', 'Done'], default: 'To Do' },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    dueDate: { type: Date }
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository' },
    organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization' },
    description: { type: String, default: '' },
    columns: {
      type: [String],
      default: ['To Do', 'In Progress', 'In Review', 'Done']
    }
  },
  { timestamps: true }
);

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  Task: mongoose.model('Task', taskSchema)
};
