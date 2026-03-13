const { DataTypes } = require('sequelize');

/**
 * User Model
 * Defines the User table and schema for the internship backend
 * 
 * @param {Sequelize} sequelize - Sequelize instance
 * @returns {Model} User model
 */
module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: {
          args: [2, 100],
          msg: 'Name must be between 2 and 100 characters',
        },
      },
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: 'Please provide a valid email address',
        },
      },
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        len: {
          args: [10, 20],
          msg: 'Phone must be between 10 and 20 characters',
        },
      },
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'manager', 'worker'),
      defaultValue: 'worker',
      validate: {
        isIn: {
          args: [['admin', 'manager', 'worker']],
          msg: 'Role must be admin, manager, or worker',
        },
      },
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'users',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        fields: ['email'],
        unique: true,
      },
      {
        fields: ['role'],
      },
    ],
  });

  return User;
};
