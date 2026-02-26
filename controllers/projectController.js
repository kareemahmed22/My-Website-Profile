const Project = require('../models/Project');
const mongoose = require('mongoose');

let MOCK_PROJECTS = [
  {
    _id: "mock1",
    title: 'E-commerce API (Mock)',
    description: 'A robust REST API for an e-commerce platform with JWT authentication, product management, and Stripe payment integration. Designed with scalability and security as top priorities.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
    githubLink: '#',
    liveDemoLink: '#'
  },
  {
    _id: "mock2",
    title: 'Real-time Chat App (Mock)',
    description: 'A low-latency messaging application using Socket.io for instant communication. Features include private rooms, message persistence, and user presence tracking.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    technologies: ['Node.js', 'Socket.io', 'Redis', 'React'],
    githubLink: '#',
    liveDemoLink: '#'
  }
];

exports.getProjects = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(MOCK_PROJECTS);
    }
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects.length > 0 ? projects : MOCK_PROJECTS);
  } catch (err) {
    res.json(MOCK_PROJECTS);
  }
};

exports.getProjectById = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const mock = MOCK_PROJECTS.find(p => p._id === req.params.id);
      return mock ? res.json(mock) : res.status(404).json({ message: 'Project not found' });
    }
    const project = await Project.findById(req.params.id);
    if (!project) {
      const mock = MOCK_PROJECTS.find(p => p._id === req.params.id);
      return mock ? res.json(mock) : res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (err) {
    const mock = MOCK_PROJECTS.find(p => p._id === req.params.id);
    mock ? res.json(mock) : res.status(500).json({ message: err.message });
  }
};

exports.createProject = async (req, res) => {
  const { title, description, image, technologies, githubLink, liveDemoLink } = req.body;
  
  if (mongoose.connection.readyState !== 1) {
    const newMock = {
      _id: "mock_" + Date.now(),
      title, description, image, technologies, githubLink, liveDemoLink
    };
    MOCK_PROJECTS.unshift(newMock); // Add to beginning
    return res.status(201).json({ 
      ...newMock,
      message: 'Project added to session storage (Mock Mode)' 
    });
  }

  const project = new Project({ title, description, image, technologies, githubLink, liveDemoLink });
  try {
    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const index = MOCK_PROJECTS.findIndex(p => p._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Project not found' });
      MOCK_PROJECTS.splice(index, 1);
      return res.json({ message: 'Project deleted (Mock Mode)' });
    }
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProject = async (req, res) => {
  const { title, description, image, technologies, githubLink, liveDemoLink, content } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) {
      const index = MOCK_PROJECTS.findIndex(p => p._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Project not found' });
      MOCK_PROJECTS[index] = { ...MOCK_PROJECTS[index], title, description, image, technologies, githubLink, liveDemoLink, content };
      return res.json(MOCK_PROJECTS[index]);
    }
    const project = await Project.findByIdAndUpdate(
      req.params.id, 
      { title, description, image, technologies, githubLink, liveDemoLink, content },
      { new: true }
    );
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
