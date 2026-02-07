const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock Data
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-featured online store built with React and Node.js.",
        tech: ["React", "Redux", "Node.js", "MongoDB"],
        image: "https://via.placeholder.com/400x300/4a90e2/ffffff?text=E-Commerce" // Placeholder
    },
    {
        id: 2,
        title: "Task Management App",
        description: "Real-time task tracker with drag-and-drop functionality.",
        tech: ["Vue.js", "Firebase", "Tailwind CSS"],
        image: "https://via.placeholder.com/400x300/50e3c2/ffffff?text=Task+App" // Placeholder
    },
    {
        id: 3,
        title: "AI Image Generator",
        description: "Interface for generating images using Stable Diffusion.",
        tech: ["Python", "FastAPI", "React"],
        image: "https://via.placeholder.com/400x300/b8e986/ffffff?text=AI+Gen" // Placeholder
    }
];

// Routes
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log("Received contact form submission:");
    console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);

    // Simulate sending email
    res.json({ success: true, message: "Message received successfully!" });
});

app.get('/', (req, res) => {
    res.send('Portfolio API is running...');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
