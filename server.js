const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, "data", "portfolio.json");

app.use(cors());
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "change-this-secret-before-deployment",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    }
}));
app.use(express.static(path.join(__dirname, "public")));

function readData() {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Get all portfolio information
app.get("/api/portfolio", (req, res) => {
    try {
        res.json(readData());
    } catch (error) {
        res.status(500).json({ message: "Error reading portfolio data" });
    }
});

// --- PROJECT ENDPOINTS ---

// Add a project
app.post("/api/projects", (req, res) => {
    const title = req.body.title?.trim();
    const description = req.body.description?.trim();

    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
    }

    const data = readData();
    const project = {
        id: Date.now(),
        title,
        description,
        technologies: req.body.technologies || []
    };

    data.projects.push(project);
    saveData(data);

    res.status(201).json(project);
});

// Edit a project
app.put("/api/projects/:id", (req, res) => {
    const data = readData();
    const project = data.projects.find(p => p.id === Number(req.params.id));

    if (!project) {
        return res.status(404).json({ message: "Project not found" });
    }

    const title = req.body.title?.trim();
    const description = req.body.description?.trim();

    if (title !== undefined && !title) {
        return res.status(400).json({ message: "Title cannot be empty" });
    }
    if (description !== undefined && !description) {
        return res.status(400).json({ message: "Description cannot be empty" });
    }

    project.title = title ?? project.title;
    project.description = description ?? project.description;
    project.technologies = req.body.technologies ?? project.technologies;

    saveData(data);
    res.json(project);
});

// Delete a project
app.delete("/api/projects/:id", (req, res) => {
    const data = readData();
    const originalLength = data.projects.length;

    data.projects = data.projects.filter(p => p.id !== Number(req.params.id));

    if (data.projects.length === originalLength) {
        return res.status(404).json({ message: "Project not found" });
    }

    saveData(data);
    res.json({ message: "Project deleted successfully" });
});

// --- SKILLS ENDPOINTS ---

// Add a skill
app.post("/api/skills", (req, res) => {
    const skill = req.body.skill?.trim();
    if (!skill) {
        return res.status(400).json({ message: "Skill name is required" });
    }

    const data = readData();
    if (data.skills.includes(skill)) {
        return res.status(400).json({ message: "Skill already exists" });
    }

    data.skills.push(skill);
    saveData(data);
    res.status(201).json({ skill });
});

// Edit a skill
app.put("/api/skills/:index", (req, res) => {
    const index = Number(req.params.index);
    const updatedSkill = req.body.skill?.trim();

    if (!updatedSkill) {
        return res.status(400).json({ message: "Updated skill name is required" });
    }

    const data = readData();
    if (index < 0 || index >= data.skills.length) {
        return res.status(404).json({ message: "Skill not found" });
    }

    data.skills[index] = updatedSkill;
    saveData(data);
    res.json({ skill: updatedSkill });
});

// Delete a skill
app.delete("/api/skills/:index", (req, res) => {
    const index = Number(req.params.index);
    const data = readData();

    if (index < 0 || index >= data.skills.length) {
        return res.status(404).json({ message: "Skill not found" });
    }

    data.skills.splice(index, 1);
    saveData(data);
    res.json({ message: "Skill deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
