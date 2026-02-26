const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Kareem Ahmed' },
  title: { type: String, required: true, default: 'Senior Backend Engineer | Node.js Specialist' },
  bio: { type: String, required: true },
  image: { type: String },
  cvUrl: { type: String },
  socialLinks: {
    github: { type: String },
    linkedin: { type: String },
    twitter: { type: String }
  },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Profile', ProfileSchema);
