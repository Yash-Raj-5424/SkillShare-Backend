const Skill = require('../models/Skill');
const User = require('../models/User');

// Get all skills
exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search skills
exports.searchSkills = async (req, res) => {
  try {
    const { query, category } = req.query;
    let searchQuery = {};
    
    if (query) {
      searchQuery.name = { $regex: query, $options: 'i' };
    }
    if (category) {
      searchQuery.category = category;
    }

    const skills = await Skill.find(searchQuery);
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add skill to user
exports.addUserSkill = async (req, res) => {
  try {
    const { skillName, proficiencyLevel } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.skills.push({ skillName, proficiencyLevel });
    await user.save();

    res.json(user.skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user skills
exports.getUserSkills = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};