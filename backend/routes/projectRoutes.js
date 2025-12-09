const express = require('express');
const router = express.Router();
const {
  getProjects,
  createProject,
  getProjectById
} = require('../controllers/projectController');

// Public routes
router.get('/', getProjects);
router.get('/:id', getProjectById);


router.post('/', createProject);

module.exports = router;