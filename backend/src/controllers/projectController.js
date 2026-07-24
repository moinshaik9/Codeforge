const MOCK_TASKS = [
  {
    _id: 'task_1',
    title: 'Design glassmorphic dark theme dashboard',
    description: 'Implement modern tailwind design system with subtle backdrop blur & glow effects.',
    status: 'Done',
    priority: 'High',
    assignee: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    dueDate: '2026-07-30'
  },
  {
    _id: 'task_2',
    title: 'Integrate Monaco Editor multi-tab file explorer',
    description: 'Enable syntax highlighting, auto-save, and tab switching across multiple files.',
    status: 'In Progress',
    priority: 'High',
    assignee: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    dueDate: '2026-08-02'
  },
  {
    _id: 'task_3',
    title: 'Setup Socket.IO live notifications & chat server',
    description: 'Broadcast real-time events when team members push code or post comments.',
    status: 'In Review',
    priority: 'Medium',
    assignee: { username: 'sarah_arch', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
    dueDate: '2026-08-05'
  },
  {
    _id: 'task_4',
    title: 'Build Docker Compose & Nginx Production Pipeline',
    description: 'Configure reverse proxy routes for API and WebSocket traffic.',
    status: 'To Do',
    priority: 'Urgent',
    assignee: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    dueDate: '2026-08-10'
  }
];

exports.getTasks = async (req, res) => {
  return res.json(MOCK_TASKS);
};

exports.createTask = async (req, res) => {
  const { title, description, status = 'To Do', priority = 'Medium' } = req.body;
  const newTask = {
    _id: `task_${Date.now()}`,
    title: title || 'New Kanban Task',
    description: description || '',
    status,
    priority,
    assignee: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    dueDate: '2026-08-15'
  };
  return res.status(201).json(newTask);
};

exports.updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  return res.json({ message: `Task ${id} moved to ${status}`, status });
};
