#!/usr/bin/env node

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const readline = require('readline');
const { Admin } = require('./models');

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (prompt) => {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
};

async function setupAdmin() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aspen';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Connected to MongoDB\n');

    // Get admin credentials
    const username = await question('Enter admin username: ');
    const email = await question('Enter admin email: ');
    const password = await question('Enter admin password: ');
    const confirmPassword = await question('Confirm admin password: ');

    if (password !== confirmPassword) {
      console.error('✗ Passwords do not match');
      rl.close();
      process.exit(1);
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ $or: [{ username }, { email }] });
    if (existingAdmin) {
      console.error('✗ Admin with this username or email already exists');
      rl.close();
      process.exit(1);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin
    const admin = new Admin({
      username,
      email,
      password: hashedPassword,
      role: 'superadmin',
    });

    await admin.save();
    console.log('\n✓ Admin account created successfully!');
    console.log(`  Username: ${username}`);
    console.log(`  Email: ${email}`);
    console.log(`  Role: superadmin`);

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('✗ Error creating admin:', error.message);
    rl.close();
    process.exit(1);
  }
}

setupAdmin();
