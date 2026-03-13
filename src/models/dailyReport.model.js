const { DataTypes } = require('sequelize');

/**
 * DailyReport Model
 * Defines the DailyReport table and schema for the internship backend
 * 
 * @param {Sequelize} sequelize - Sequelize instance
 * @returns {Model} DailyReport model
 */
module.exports = (sequelize) => {
  const DailyReport = sequelize.define('DailyReport', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'projects',
        key: 'id',
      },
      validate: {
        isInt: {
          msg: 'Project ID must be a valid integer',
        },
      },
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      validate: {
        isInt: {
          msg: 'User ID must be a valid integer',
        },
      },
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: {
          msg: 'Date must be a valid date',
        },
      },
    },
    work_description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: {
          args: [10, 3000],
          msg: 'Work description must be between 10 and 3000 characters',
        },
      },
    },
    weather: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: {
          args: [2, 100],
          msg: 'Weather must be between 2 and 100 characters',
        },
      },
    },
    worker_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'Worker count must be a valid integer',
        },
        min: {
          args: [1],
          msg: 'Worker count must be at least 1',
        },
        max: {
          args: [10000],
          msg: 'Worker count must be less than 10000',
        },
      },
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'daily_reports',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        fields: ['project_id'],
      },
      {
        fields: ['user_id'],
      },
      {
        fields: ['date'],
      },
      {
        fields: ['created_at'],
      },
      {
        fields: ['project_id', 'user_id', 'date'],
        unique: true,
      },
    ],
  });

  return DailyReport;
};
