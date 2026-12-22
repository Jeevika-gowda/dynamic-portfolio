const PROJECTS_API = "/api/projects";
const SKILLS_API = "/api/skills";

// Load both projects and skills from the backend
async function loadDashboard() {
    try {
        const response = await fetch("/api/portfolio");
        const data = await response.json();

        renderProjects(data.projects || []);
        renderSkills(data.skills || []);
    } catch (error) {
        console.error("Error loading dashboard:", error);
    }
}

// --- PROJECTS ---

function renderProjects(projects) {
    const projectList = document.getElementById("projectList");
    projectList.innerHTML = "";

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const technologies = document.createElement("p");
        technologies.textContent = "Technologies: " + project.technologies.join(", ");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editProject(project);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteProject(project.id);

        card.append(heading, description, technologies, editButton, deleteButton);
        projectList.appendChild(card);
    });
}

document.getElementById("projectForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const technologies = document.getElementById("technologies").value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    if (!title || !description) {
        alert("Please enter a title and description.");
        return;
    }

    const response = await fetch(PROJECTS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, technologies })
    });

    if (!response.ok) {
        alert("Could not add project.");
        return;
    }

    this.reset();
    alert("Project added successfully!");
    loadDashboard();
});

async function editProject(project) {
    const title = prompt("Enter the new project title:", project.title);
    if (title === null) return;

    const description = prompt("Enter the new description:", project.description);
    if (description === null) return;

    const technologies = prompt("Enter technologies separated by commas:", project.technologies.join(", "));
    if (technologies === null) return;

    const response = await fetch(`${PROJECTS_API}/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title.trim(),
            description: description.trim(),
            technologies: technologies.split(",").map(item => item.trim()).filter(Boolean)
        })
    });

    if (!response.ok) {
        alert("Could not update project.");
        return;
    }

    alert("Project updated successfully!");
    loadDashboard();
}

async function deleteProject(id) {
    if (!confirm("Are you sure you want to delete this project?")) return;

    const response = await fetch(`${PROJECTS_API}/${id}`, { method: "DELETE" });

    if (!response.ok) {
        alert("Could not delete project.");
        return;
    }

    alert("Project deleted successfully!");
    loadDashboard();
}

// --- SKILLS ---

function renderSkills(skills) {
    const skillList = document.getElementById("skillList");
    skillList.innerHTML = "";

    skills.forEach((skill, index) => {
        const item = document.createElement("div");
        item.className = "project-card";

        const name = document.createElement("span");
        name.textContent = skill + " ";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editSkill(index, skill);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteSkill(index);

        item.append(name, editBtn, deleteBtn);
        skillList.appendChild(item);
    });
}

document.getElementById("skillForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const skillInput = document.getElementById("skillInput");
    const skill = skillInput.value.trim();

    if (!skill) {
        alert("Please enter a skill name.");
        return;
    }

    const response = await fetch(SKILLS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skill })
    });

    if (!response.ok) {
        const err = await response.json();
        alert(err.message || "Could not add skill.");
        return;
    }

    this.reset();
    alert("Skill added successfully!");
    loadDashboard();
});

async function editSkill(index, currentSkill) {
    const updatedSkill = prompt("Enter the updated skill name:", currentSkill);
    if (updatedSkill === null) return;

    const response = await fetch(`${SKILLS_API}/${index}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skill: updatedSkill.trim() })
    });

    if (!response.ok) {
        alert("Could not update skill.");
        return;
    }

    alert("Skill updated successfully!");
    loadDashboard();
}

async function deleteSkill(index) {
    if (!confirm("Are you sure you want to delete this skill?")) return;

    const response = await fetch(`${SKILLS_API}/${index}`, { method: "DELETE" });

    if (!response.ok) {
        alert("Could not delete skill.");
        return;
    }

    alert("Skill deleted successfully!");
    loadDashboard();
}

// Load data when the page opens
loadDashboard();
