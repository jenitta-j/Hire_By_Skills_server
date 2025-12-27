const express = require('express');
const Job = require('../models/Job');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { mockJobs } = require('../mockData');
const router = express.Router();

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('createdBy', 'name email').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    // Fallback to mock data if database is not available
    console.log('Using mock data for jobs');
    res.json(mockJobs);
  }
});

// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'name email');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create job (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, skills, budget, duration } = req.body;
    
    const job = new Job({
      title,
      description,
      skills,
      budget,
      duration,
      createdBy: req.user._id
    });

    await job.save();
    await job.populate('createdBy', 'name email');
    
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update job (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const { title, description, skills, budget, duration } = req.body;
    
    job.title = title || job.title;
    job.description = description || job.description;
    job.skills = skills || job.skills;
    job.budget = budget || job.budget;
    job.duration = duration || job.duration;

    await job.save();
    await job.populate('createdBy', 'name email');
    
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete job (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;