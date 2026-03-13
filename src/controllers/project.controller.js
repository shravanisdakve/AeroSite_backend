const { Project, User, DailyReport } = require('../models');

/**
 * Helper to transform camelCase request to snake_case DB fields
 */
const mapProjectData = (data) => {
  const mapping = {
    startDate: 'start_date',
    endDate: 'end_date',
  };
  
  const transformed = {};
  Object.keys(data).forEach(key => {
    const targetKey = mapping[key] || key;
    transformed[targetKey] = data[key];
  });
  return transformed;
};

/**
 * Create a new project
 * POST /api/projects
 */
const createProject = async (req, res, next) => {
  try {
    const mappedBody = mapProjectData(req.body);
    
    // Explicitly destructure to prevent over-posting and field injection
    const { name, description, start_date, end_date, status, budget, location } = mappedBody;

    const project = await Project.create({
      name,
      description,
      start_date,
      end_date,
      status: status || 'planned',
      budget,
      location,
      created_by: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all projects
 * GET /api/projects
 */
const getProjects = async (req, res, next) => {
  try {
    const { status, limit = 10, offset = 0 } = req.query;
    const filter = status ? { status } : {};

    const { count, rows } = await Project.findAndCountAll({
      where: filter,
      include: [{ model: User, as: 'creator', attributes: ['id', 'name', 'role'] }],
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: rows,
      pagination: { 
        total: count, 
        limit: parseInt(limit, 10), 
        offset: parseInt(offset, 10) 
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get project by ID
 * GET /api/projects/:id
 */
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name'] },
        { 
          model: DailyReport, 
          as: 'dprs',
          include: [{ model: User, as: 'user', attributes: ['id', 'name'] }]
        }
      ],
    });

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

/**
 * Update project
 * PUT /api/projects/:id
 */
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Protect system fields by whitelisting updateable columns
    const allowedFields = ['name', 'description', 'startDate', 'endDate', 'status', 'budget', 'location'];
    const updatePayload = {};
    
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updatePayload[field] = req.body[field];
      }
    });

    const mappedUpdates = mapProjectData(updatePayload);
    await project.update(mappedUpdates);

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete project
 * DELETE /api/projects/:id
 */
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    await project.destroy();
    return res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
