const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// In-memory storage
let users = [
  {
    _id: 'admin1',
    name: 'Admin User',
    email: 'admin@hirebeskill.com',
    password: 'admin123', // Plain text for testing
    role: 'admin'
  }
];

let jobs = [
  {
    _id: '1',
    title: "Full Stack Web Developer",
    description: "We are looking for a skilled full stack developer to build a modern e-commerce platform. The project involves creating both frontend and backend components with user authentication, payment integration, and admin dashboard.",
    skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
    budget: 2500,
    duration: "2-3 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    title: "Mobile App Developer (React Native)",
    description: "Develop a cross-platform mobile application for food delivery service. The app should include real-time tracking, payment gateway integration, and push notifications.",
    skills: ["React Native", "JavaScript", "Firebase", "API Integration"],
    budget: 3000,
    duration: "3-4 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    title: "UI/UX Designer for SaaS Platform",
    description: "Design user interface and user experience for a project management SaaS platform. Create wireframes, prototypes, and final designs that are modern and user-friendly.",
    skills: ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping"],
    budget: 1500,
    duration: "1-2 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '4',
    title: "Python Data Analyst",
    description: "Analyze large datasets to extract business insights and create data visualizations. Experience with machine learning algorithms is a plus.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL", "Machine Learning"],
    budget: 2000,
    duration: "1 month",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '5',
    title: "WordPress Website Development",
    description: "Create a professional business website using WordPress with custom theme development, SEO optimization, and responsive design.",
    skills: ["WordPress", "PHP", "HTML", "CSS", "JavaScript", "SEO"],
    budget: 800,
    duration: "3-4 weeks",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '6',
    title: "Digital Marketing Specialist",
    description: "Develop and execute digital marketing campaigns across social media platforms, Google Ads, and email marketing to increase brand awareness and sales.",
    skills: ["Social Media Marketing", "Google Ads", "SEO", "Content Marketing", "Analytics"],
    budget: 1200,
    duration: "2 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '7',
    title: "DevOps Engineer",
    description: "Set up CI/CD pipelines, manage cloud infrastructure on AWS, and implement monitoring solutions for a growing startup.",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
    budget: 3500,
    duration: "2-3 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '8',
    title: "Blockchain Developer",
    description: "Develop smart contracts and DeFi applications on Ethereum blockchain. Experience with Solidity and Web3 required.",
    skills: ["Solidity", "Web3.js", "Ethereum", "Smart Contracts", "JavaScript"],
    budget: 4000,
    duration: "3-4 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '9',
    title: "Content Writer & SEO Specialist",
    description: "Create engaging blog posts, website content, and optimize for search engines. Experience in tech industry preferred.",
    skills: ["Content Writing", "SEO", "WordPress", "Google Analytics", "Copywriting"],
    budget: 600,
    duration: "1 month",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '10',
    title: "Machine Learning Engineer",
    description: "Build and deploy ML models for recommendation system. Experience with TensorFlow and cloud platforms required.",
    skills: ["Python", "TensorFlow", "Machine Learning", "AWS", "Data Science"],
    budget: 3200,
    duration: "2-3 months",
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Register
router.post('/auth/register', (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Create user
    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
      password, // Store plain text for testing
      role: role || 'user'
    };
    
    users.push(newUser);

    // Generate token
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login
router.post('/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Simple password check
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all jobs
router.get('/jobs', (req, res) => {
  res.json(jobs);
});

// Get single job
router.get('/jobs/:id', (req, res) => {
  const job = jobs.find(j => j._id === req.params.id);
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json(job);
});

// Create job
router.post('/jobs', (req, res) => {
  const { title, description, skills, budget, duration } = req.body;
  
  const newJob = {
    _id: Date.now().toString(),
    title,
    description,
    skills,
    budget,
    duration,
    createdBy: { _id: 'admin1', name: 'Admin User', email: 'admin@hirebeskill.com' },
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  jobs.push(newJob);
  res.status(201).json(newJob);
});

// Delete job
router.delete('/jobs/:id', (req, res) => {
  const jobIndex = jobs.findIndex(j => j._id === req.params.id);
  if (jobIndex === -1) {
    return res.status(404).json({ message: 'Job not found' });
  }
  
  jobs.splice(jobIndex, 1);
  res.json({ message: 'Job deleted successfully' });
});

// Sample applications data
let applications = [
  {
    _id: 'app1',
    job: {
      _id: '1',
      title: 'Full Stack Web Developer',
      description: 'Build a modern e-commerce platform with React and Node.js',
      budget: 2500,
      duration: '2-3 months',
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript']
    },
    user: 'admin1',
    status: 'pending',
    appliedAt: new Date('2024-01-15')
  },
  {
    _id: 'app2', 
    job: {
      _id: '3',
      title: 'UI/UX Designer for SaaS Platform',
      description: 'Design user interface for project management platform',
      budget: 1500,
      duration: '1-2 months',
      skills: ['Figma', 'Adobe XD', 'UI Design', 'UX Research', 'Prototyping']
    },
    user: 'admin1',
    status: 'accepted',
    appliedAt: new Date('2024-01-10')
  },
  {
    _id: 'app3',
    job: {
      _id: '4',
      title: 'Python Data Analyst',
      description: 'Analyze datasets and create visualizations',
      budget: 2000,
      duration: '1 month',
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL']
    },
    user: 'admin1',
    status: 'pending',
    appliedAt: new Date('2024-01-12')
  }
];

// Apply for job
router.post('/apply/:jobId', (req, res) => {
  const jobId = req.params.jobId;
  const job = jobs.find(j => j._id === jobId);
  
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }

  const newApplication = {
    _id: Date.now().toString(),
    job: {
      _id: job._id,
      title: job.title,
      budget: job.budget
    },
    user: 'admin1', // Default user for testing
    status: 'pending',
    appliedAt: new Date()
  };

  applications.push(newApplication);
  res.status(201).json({ message: 'Application submitted successfully' });
});

// Get user applications
router.get('/apply/my-applications', (req, res) => {
  res.json(applications);
});

module.exports = router;