const express = require('express');
const router = express.Router();
const Grievance = require('../models/Grievance');

// GET /api/grievances - Get all grievances
router.get('/', async (req, res) => {
  try {
    const { status, mood, severity, sortBy = 'dateCreated', order = 'desc' } = req.query;
    
    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (mood) filter.mood = mood;
    if (severity) filter.severity = severity;

    // Build sort object
    const sort = {};
    sort[sortBy] = order === 'desc' ? -1 : 1;

    const grievances = await Grievance.find(filter).sort(sort);
    
    res.json({
      success: true,
      count: grievances.length,
      data: grievances
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching grievances',
      error: error.message
    });
  }
});

// GET /api/grievances/:id - Get a specific grievance
router.get('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);
    
    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    res.json({
      success: true,
      data: grievance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching grievance',
      error: error.message
    });
  }
});

// POST /api/grievances - Create a new grievance
router.post('/', async (req, res) => {
  try {
    console.log("##", req.body)
    const { title, explanation, mood, solution, severity } = req.body;

    const grievance = new Grievance({
      title,
      explanation,
      mood,
      solution,
      severity,
    });

    const savedGrievance = await grievance.save();

    res.status(201).json({
      success: true,
      message: 'Grievance created successfully',
      data: savedGrievance
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating grievance',
      error: error.message
    });
  }
});

// PUT /api/grievances/:id - Update a grievance
router.put('/:id', async (req, res) => {
  try {
    const { title, explanation, mood, solution, severity, status } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (explanation !== undefined) updateData.explanation = explanation;
    if (mood !== undefined) updateData.mood = mood;
    if (solution !== undefined) updateData.solution = solution;
    if (severity !== undefined) updateData.severity = severity;
    if (status !== undefined) updateData.status = status;

    const grievance = await Grievance.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    res.json({
      success: true,
      message: 'Grievance updated successfully',
      data: grievance
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating grievance',
      error: error.message
    });
  }
});

// DELETE /api/grievances/:id - Delete a grievance
router.delete('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findByIdAndDelete(req.params.id);

    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    res.json({
      success: true,
      message: 'Grievance deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting grievance',
      error: error.message
    });
  }
});

// GET /api/grievances/stats/summary - Get grievance statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalGrievances = await Grievance.countDocuments();
    const openGrievances = await Grievance.countDocuments({ status: 'unresolved' });
    const resolvedGrievances = await Grievance.countDocuments({ status: 'resolved' });
    
    const moodStats = await Grievance.aggregate([
      { $group: { _id: '$mood', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const severityStats = await Grievance.aggregate([
      { $group: { _id: '$severity', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        total: totalGrievances,
        open: openGrievances,
        resolved: resolvedGrievances,
        inProgress: await Grievance.countDocuments({ status: 'in-progress' }),
        moodBreakdown: moodStats,
        severityBreakdown: severityStats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;
