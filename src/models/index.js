const sequelize = require('../config/database');
const UserModel = require('./user.model');
const ProjectModel = require('./project.model');
const DailyReportModel = require('./dailyReport.model');

// Initialize all models
const User = UserModel(sequelize);
const Project = ProjectModel(sequelize);
const DailyReport = DailyReportModel(sequelize);

// Define associations

// User and Project associations
User.hasMany(Project, {
  foreignKey: 'created_by',
  as: 'createdProjects',
});

Project.belongsTo(User, {
  foreignKey: 'created_by',
  as: 'creator',
});

// Project and DailyReport associations
Project.hasMany(DailyReport, {
  foreignKey: 'project_id',
  as: 'dprs',
});

DailyReport.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project',
});

// User and DailyReport associations
User.hasMany(DailyReport, {
  foreignKey: 'user_id',
  as: 'reports',
});

DailyReport.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

// Export sequelize and all models
module.exports = {
  sequelize,
  User,
  Project,
  DailyReport,
};
