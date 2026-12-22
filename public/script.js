async function loadPortfolio() {
    try {
        const response = await fetch("/api/portfolio");
        if (!response.ok) {
            throw new Error("Failed to load portfolio");
        }

        const data = await response.json();

        // 1. Display skills
        const skillList = document.querySelector(".skill-list");
        if (skillList) {
            skillList.replaceChildren();
            data.skills.forEach(skill => {
                const span = document.createElement("span");
                span.textContent = skill;
                skillList.appendChild(span);
            });
        }

        // 2. Display projects (without a delete button!)
        const projectGrid = document.querySelector(".project-grid");
        if (projectGrid) {
            projectGrid.replaceChildren();
            data.projects.forEach(project => {
                const card = document.createElement("div");
                card.className = "project-card";

                const title = document.createElement("h3");
                title.textContent = project.title;

                const description = document.createElement("p");
                description.textContent = project.description;

                const technologies = document.createElement("span");
                technologies.textContent = project.technologies.join(" · ");

                card.append(title, description, technologies);
                projectGrid.appendChild(card);
            });
        }

        // 3. Display achievements
        const achievementList = document.querySelector(".achievement-list");
        if (achievementList && data.achievements) {
            achievementList.replaceChildren();
            data.achievements.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                achievementList.appendChild(li);
            });
        }

        console.log("Portfolio displayed successfully!");
    } catch (error) {
        console.error("Error loading portfolio:", error);
    }
}

loadPortfolio();
