const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const sampleJobs = [
  {
    title: "Full Stack Web Developer",
    description: "We are looking for a skilled full stack developer to build a modern e-commerce platform. The project involves creating both frontend and backend components with user authentication, payment integration, and admin dashboard.",
    skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
    budget: 2500,
    duration: "2-3 months"
  },
  {
    title: "Mobile App Developer (React Native)",
    description: "Develop a cross-platform mobile application for food delivery service. The app should include real-time tracking, payment gateway integration, and push notifications.",
    skills: ["React Native", "JavaScript", "Firebase", "API Integration"],
    budget: 3000,
    duration: "3-4 months"
  },
  {
    title: "UI/UX Designer for SaaS Platform",
    description: "Design user interface and user experience for a project management SaaS platform. Create wireframes, prototypes, and final designs that are modern and user-friendly.",
    skills: ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping"],
    budget: 1500,
    duration: "1-2 months"
  },
  {
    title: "Python Data Analyst",
    description: "Analyze large datasets to extract business insights and create data visualizations. Experience with machine learning algorithms is a plus.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL", "Machine Learning"],
    budget: 2000,
    duration: "1 month"
  },
  {
    title: "WordPress Website Development",
    description: "Create a professional business website using WordPress with custom theme development, SEO optimization, and responsive design.",
    skills: ["WordPress", "PHP", "HTML", "CSS", "JavaScript", "SEO"],
    budget: 800,
    duration: "3-4 weeks"
  },
  {
    title: "Digital Marketing Specialist",
    description: "Develop and execute digital marketing campaigns across social media platforms, Google Ads, and email marketing to increase brand awareness and sales.",
    skills: ["Social Media Marketing", "Google Ads", "SEO", "Content Marketing", "Analytics"],
    budget: 1200,
    duration: "2 months"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create admin user if doesn't exist
    let adminUser = await User.findOne({ email: 'admin@hirebeskill.com' });
    if (!adminUser) {
      adminUser = new User({
        name: 'Admin User',
        email: 'admin@hirebeskill.com',
        password: 'admin123',
        role: 'admin'
      });
      await adminUser.save();
      console.log('Admin user created');
    }

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Create sample jobs
    const jobsWithAdmin = sampleJobs.map(job => ({
      ...job,
      createdBy: adminUser._id
    }));

    await Job.insertMany(jobsWithAdmin);
    console.log(`${sampleJobs.length} sample jobs created successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();