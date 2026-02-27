const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
// const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb';
// mongoose.connect(mongoURI, { 
//     useNewUrlParser: true, 
//     useUnifiedTopology: true 
// })
// .then(() => console.log('MongoDB Connected'))
// .catch(err => console.log(err));

dotenv.config();

const projects = [
  {
    title: 'E-commerce API',
    description: 'A fully functional REST API for an e-commerce platform with JWT authentication and payment integration.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Stripe'],
    githubLink: 'https://github.com/example/ecommerce-api',
    liveDemoLink: 'https://example-ecommerce.com'
  },
  {
    title: 'Real-time Chat App',
    description: 'A real-time messaging application using Socket.io for instant communication.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    technologies: ['Node.js', 'Socket.io', 'Redis', 'React'],
    githubLink: 'https://github.com/example/chat-app',
    liveDemoLink: 'https://example-chat.com'
  },
  {
    title: 'Task Management System',
    description: 'A robust task management system with team collaboration and role-based access control.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    technologies: ['Node.js', 'PostgreSQL', 'Sequelize', 'Express'],
    githubLink: 'https://github.com/example/task-manager',
    liveDemoLink: 'https://example-tasks.com'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio');
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
