const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Create Contact Message
exports.createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    // Send thank you email to user
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Thank you for contacting Exploreza',
        html: `
          <h2>Thank you ${name}!</h2>
          <p>We received your message and will get back to you soon.</p>
          <p>Your message: ${message}</p>
          <p>Best regards,<br>Exploreza Team</p>
        `
      });
    } catch (emailErr) {
      console.log('Email not sent:', emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Contact message sent successfully',
      contact
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get All Contacts (Admin)
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mark Contact as Read
exports.markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Contact marked as read',
      contact
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
