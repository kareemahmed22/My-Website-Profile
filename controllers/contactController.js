const Contact = require('../models/Contact');
const mongoose = require('mongoose');

exports.postContact = async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please fill all fields' });
  }

  // Fallback if DB is not connected
  if (mongoose.connection.readyState !== 1) {
    console.log('--- MOCK CONTACT SUBMISSION ---');
    console.log(`From: ${name} (${email})`);
    console.log(`Message: ${message}`);
    console.log('-------------------------------');
    return res.status(201).json({ message: 'Message received (Mock/Demo Mode)' });
  }

  const contact = new Contact({ name, email, message });
  try {
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
