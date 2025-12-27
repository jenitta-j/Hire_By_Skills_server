// Mock data for testing without MongoDB
const mockJobs = [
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
  }
];

const mockUsers = [
  {
    _id: 'admin1',
    name: 'Admin User',
    email: 'admin@hirebeskill.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.s5uO.G', // admin123
    role: 'admin'
  }
];

module.exports = { mockJobs, mockUsers };