const Client = require('../models/client');

const getClients = async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: clients.length,
      data: clients
    });
  } catch (error) {
    console.error('Error fetching clients:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

const createClient = async (req, res) => {
  try {
    const { name, designation, description, image, company } = req.body;
    
    if (!name || !designation || !description || !image) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, designation, description, and image'
      });
    }
    
    const client = new Client({
      name,
      designation,
      description,
      image,
      company: company || ''
    });
    
    await client.save();
    
    res.status(201).json({
      success: true,
      message: 'Client created successfully',
      data: client
    });
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  getClients,
  createClient
};