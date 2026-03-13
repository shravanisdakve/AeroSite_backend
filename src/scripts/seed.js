/**
 * Database Seed Script
 * Inserts demo users for admin, manager, and worker roles
 * Run with: node src/scripts/seed.js
 */

// Load environment variables
require('dotenv').config();

const bcrypt = require('bcryptjs');
const { User, sequelize } = require('../models');

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');

    // 1. Authenticate connection
    await sequelize.authenticate();
    console.log('✅ Connection has been established successfully.');

    // 2. Prepare demo users data
    const password = 'password123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        phone: '1234567890',
        password_hash: hashedPassword,
        role: 'admin',
      },
      {
        name: 'Project Manager',
        email: 'manager@example.com',
        phone: '9876543210',
        password_hash: hashedPassword,
        role: 'manager',
      },
      {
        name: 'Site Worker',
        email: 'worker@example.com',
        phone: '5556667777',
        password_hash: hashedPassword,
        role: 'worker',
      },
    ];

    // 3. Insert users (skip if email exists)
    for (const userData of users) {
      const [user, created] = await User.findOrCreate({
        where: { email: userData.email },
        defaults: userData,
      });

      if (created) {
        console.log(`✨ Created ${userData.role}: ${userData.email}`);
      } else {
        console.log(`ℹ️  Skipped ${userData.role} (already exists): ${userData.email}`);
      }
    }

    console.log('\n🚀 Seeding finished successfully!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seeding failed:');
    console.error(error);
    process.exit(1);
  }
}

// Execute the seed function
seed();
