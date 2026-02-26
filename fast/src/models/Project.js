// src/models/Project.js
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String }, // URL or path to image
  technologies: [{ type: String }], // e.g., ['Node.js', 'Express', 'MongoDB']
  githubLink: { type: String },
  liveDemoLink: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
