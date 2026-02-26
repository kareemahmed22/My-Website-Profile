const Profile = require('../models/Profile');
const mongoose = require('mongoose');

// Mock Profile Data
const mockProfile = {
  name: 'Kareem Ahmed',
  title: 'Senior Backend Engineer | Node.js Developer',
  bio: 'Expert in architecting high-performance, scalable backend systems with Node.js and MongoDB. Over 5 years of experience in system design and API optimization.',
  image: '/profile.png',
  cvUrl: '#',
  socialLinks: {
    github: 'https://github.com/kareem',
    linkedin: 'https://linkedin.com/in/kareem'
  }
};

exports.getProfile = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    console.log('Using Mock Profile Data (DB disconnected)');
    return res.json(mockProfile);
  }

  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(mockProfile);
      await profile.save();
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'Database disconnected. Cannot update profile in mock mode.' });
  }

  try {
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();

    const updates = req.body;
    Object.keys(updates).forEach(key => {
      profile[key] = updates[key];
    });

    profile.updatedAt = Date.now();
    const updatedProfile = await profile.save();
    res.json(updatedProfile);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
