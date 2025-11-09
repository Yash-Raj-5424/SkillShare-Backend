const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  getAllSkills, 
  searchSkills, 
  addUserSkill, 
  getUserSkills 
} = require('../controllers/skillController');

// Public routes
router.get('/', getAllSkills);
router.get('/search', searchSkills);

// Protected routes
router.post('/user', auth, addUserSkill);
router.get('/user/:userId', auth, getUserSkills);
router.get('/user', auth, getUserSkills);

module.exports = router;