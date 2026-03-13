const { Project, DailyReport, User } = require('../models');

/**
 * Create a new Daily Progress Report (DPR)
 * POST /api/projects/:id/dpr
 */
exports.createDpr = async (req, res, next) => {
  try {
    const { id: projectId } = req.params;
    const { date, workDescription, weather, workerCount } = req.body;

    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const report = await DailyReport.create({
      project_id: projectId,
      user_id: req.user.id,
      date,
      work_description: workDescription,
      weather,
      worker_count: workerCount,
    });

    return res.status(201).json({
      success: true,
      message: 'Daily report submitted',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all DPRs for a project
 * GET /api/projects/:id/dpr
 */
exports.getProjectDprs = async (req, res, next) => {
  try {
    const { id: projectId } = req.params;
    const { date } = req.query;

    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const filter = { project_id: projectId };
    if (date) filter.date = date;

    const reports = await DailyReport.findAll({
      where: filter,
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'role'] }],
      order: [['date', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};
