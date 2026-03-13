const { DataTypes } = require('sequelize');

/**
 * Project Model
 * Defines the Project table and schema for the internship backend
 * 
 * @param {Sequelize} sequelize - Sequelize instance
 * @returns {Model} Project model
 */
module.exports = (sequelize) => {
  const Project = sequelize.define('Project', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        len: {
          args: [3, 150],
          msg: 'Project name must be between 3 and 150 characters',
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: {
          args: [10, 2000],
          msg: 'Description must be between 10 and 2000 characters',
        },
      },
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isDate: {
          msg: 'Start date must be a valid date',
        },
      },
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isDate: {
          msg: 'End date must be a valid date',
        },
      },
    },
    status: {
      type: DataTypes.ENUM('planned', 'active', 'completed'),
      defaultValue: 'planned',
      validate: {
        isIn: {
          args: [['planned', 'active', 'completed']],
          msg: 'Status must be planned, active, or completed',
        },
      },
    },
    budget: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        isDecimal: {
          msg: 'Budget must be a valid decimal number',
        },
        min: {
          args: [0],
          msg: 'Budget must be a positive number',
        },
      },
    },
    location: {
      type: DataTypes.STRING(200),
      allowNull: true,
      validate: {
        len: {
          args: [2, 200],
          msg: 'Location must be between 2 and 200 characters',
        },
      },
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      validate: {
        isInt: {
          msg: 'Created by must be a valid user ID',
        },
      },
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'projects',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        fields: ['status'],
      },
      {
        fields: ['created_by'],
      },
      {
        fields: ['created_at'],
      },
    ],
  });

  return Project;
};
