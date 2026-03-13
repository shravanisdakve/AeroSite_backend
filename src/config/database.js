const { Sequelize } = require('sequelize');

// Create Sequelize instance for MySQL using environment variables
const sequelize = new Sequelize(
  process.env.DB_NAME || 'internship_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      timestamps: false,
      underscored: true,
    },
    dialectOptions: {
      connectTimeout: 10000,
      supportBigNumbers: true,
      bigNumberStrings: true,
    },
  }
);

module.exports = sequelize;
