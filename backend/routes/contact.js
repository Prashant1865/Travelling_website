const express = require('express');
const router = express.Router();
const { createContact, getAllContacts, markAsRead } = require('../controllers/contactController');

// Public route
router.post('/', createContact);

// Admin routes
router.get('/', getAllContacts);
router.put('/:id/read', markAsRead);

module.exports = router;
