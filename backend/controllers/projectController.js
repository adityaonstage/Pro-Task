const Project = require('../models/Project');
const User = require('../models/User');
const Task = require('../models/Task');

// Create a new project
exports.createProject = async (req, res) => {
  try {
    const { name, description, members } = req.body;
    const project = new Project({ name, description, members: members || [req.user.id] });
    await project.save();
    // Add project to each member's projects list
    await User.updateMany({ _id: { $in: project.members } }, { $push: { projects: project._id } });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all projects for authenticated user
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single project by ID (with tasks)
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('tasks');
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update project details
exports.updateProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    // Remove project from users' projects list
    await User.updateMany({ _id: { $in: project.members } }, { $pull: { projects: project._id } });
    // Delete all tasks in the project
    await Task.deleteMany({ projectId: project._id });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Add member to project
exports.addMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (!project.members.includes(userId)) {
      project.members.push(userId);
      await project.save();
      await User.findByIdAndUpdate(userId, { $push: { projects: project._id } });
    }
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Remove member from project
exports.removeMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    project.members = project.members.filter((id) => id.toString() !== userId);
    await project.save();
    await User.findByIdAndUpdate(userId, { $pull: { projects: project._id } });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
