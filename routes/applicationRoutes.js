const express = require('express');
const Job = require('../models/Job');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// Apply for job
router.post('/:jobId', authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied
    const alreadyApplied = job.applications.some(
      app => app.user.toString() === req.user._id.toString()
    );

    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Add application
    job.applications.push({
      user: req.user._id,
      appliedAt: new Date()
    });

    await job.save();
    res.json({ message: 'Application submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user applications
router.get('/my-applications', authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({
      'applications.user': req.user._id
    }).populate('createdBy', 'name email');

    const applications = jobs.map(job => {
      const application = job.applications.find(
        app => app.user.toString() === req.user._id.toString()
      );
      return {
        job,
        appliedAt: application.appliedAt
      };
    });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;