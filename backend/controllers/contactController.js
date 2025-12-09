const Contact = require('../models/contact');


const submitContact = async (req, res) => {
  try {
    const { fullName, email, mobileNumber, city } = req.body;
    
    if (!fullName || !email || !mobileNumber || !city) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all fields: fullName, email, mobileNumber, city'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }
    
    const contact = new Contact({
      fullName,
      email,
      mobileNumber,
      city
    });
    
    await contact.save();
    
    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error submitting contact:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};


const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ submittedAt: -1 });
    res.json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  submitContact,
  getContacts
};