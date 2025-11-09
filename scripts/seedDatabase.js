const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Request = require('../models/Request');

const users = [
  {
    name: 'John Smith',
    email: 'john@example.com',
    password: 'password123',
    skills: [
      { skillName: 'JavaScript', proficiencyLevel: 'Expert' },
      { skillName: 'React', proficiencyLevel: 'Advanced' },
      { skillName: 'Node.js', proficiencyLevel: 'Intermediate' }
    ]
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    password: 'password123',
    skills: [
      { skillName: 'Python', proficiencyLevel: 'Expert' },
      { skillName: 'Data Science', proficiencyLevel: 'Advanced' },
      { skillName: 'Machine Learning', proficiencyLevel: 'Expert' }
    ]
  },
  {
    name: 'Mike Davis',
    email: 'mike@example.com',
    password: 'password123',
    skills: [
      { skillName: 'UI/UX Design', proficiencyLevel: 'Expert' },
      { skillName: 'Figma', proficiencyLevel: 'Advanced' },
      { skillName: 'Adobe XD', proficiencyLevel: 'Advanced' }
    ]
  },
  {
    name: 'Emily Chen',
    email: 'emily@example.com',
    password: 'password123',
    skills: [
      { skillName: 'Digital Marketing', proficiencyLevel: 'Expert' },
      { skillName: 'SEO', proficiencyLevel: 'Advanced' },
      { skillName: 'Content Writing', proficiencyLevel: 'Expert' }
    ]
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Request.deleteMany({});
    console.log('Cleared existing data');

    // Hash passwords and create users
    const createdUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return await User.create({
          ...user,
          password: hashedPassword
        });
      })
    );
    console.log('Created users');

    // Create some sample requests
    const requests = [
      {
        requestor: createdUsers[0]._id,
        tutor: createdUsers[1]._id,
        skill: 'Python',
        status: 'pending',
        message: 'I would like to learn Python basics'
      },
      {
        requestor: createdUsers[2]._id,
        tutor: createdUsers[0]._id,
        skill: 'JavaScript',
        status: 'accepted',
        message: 'Need help with advanced JavaScript concepts'
      },
      {
        requestor: createdUsers[3]._id,
        tutor: createdUsers[2]._id,
        skill: 'UI/UX Design',
        status: 'completed',
        message: 'Looking for guidance in UI/UX principles'
      }
    ];

    await Request.insertMany(requests);
    console.log('Created requests');

    console.log('Database seeded successfully!');
    console.log('\nTest User Credentials:');
    console.log('Email: john@example.com');
    console.log('Password: password123');

    await mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();