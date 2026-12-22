 # Dynamic Personal Portfolio & Admin Dashboard

A full-stack personal portfolio website paired with a graphical admin dashboard. Manage projects and skills dynamically without modifying source code.

## Application Architecture

- **Public portfolio:** Semantic HTML5, CSS3, and vanilla JavaScript in `public/index.html`, `public/style.css`, and `public/script.js`. Portfolio data is loaded dynamically with the Fetch API.
- **Admin dashboard:** `public/admin.html` and `public/admin.js` provide create, read, update, and delete (CRUD) operations for projects and skills.
- **Backend and REST API:** Node.js and Express in `server.js` serve static assets and JSON API endpoints with input validation.
- **Data storage:** `data/portfolio.json` is the lightweight JSON data store shared by the public portfolio and admin dashboard.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/portfolio` | Retrieves portfolio data, including skills, projects, and achievements. |
| `POST` | `/api/projects` | Adds a project (`title`, `description`, `technologies`). |
| `PUT` | `/api/projects/:id` | Updates a project by its numeric ID. |
| `DELETE` | `/api/projects/:id` | Deletes a project by its numeric ID. |
| `POST` | `/api/skills` | Adds a skill (`skill`). |
| `PUT` | `/api/skills/:index` | Updates a skill by its array index. |
| `DELETE` | `/api/skills/:index` | Deletes a skill by its array index. |

## Local Setup

1. Clone the repository and enter its directory:

	```bash
	git clone https://github.com
	cd dynamic-portfolio
	```

2. Install dependencies:

	```bash
	npm install
	```

3. Start the server:

	```bash
	node server.js
	```

4. Open the application:
	- Public portfolio: <http://localhost:3000>
	- Admin dashboard: <http://localhost:3000/admin.html>

## Known Limitations

- **Ephemeral storage on free hosting:** The app stores data in `data/portfolio.json`. Hosting platforms with ephemeral filesystems may reset changes when the server restarts or sleeps.
- **Authentication:** The admin dashboard is accessible at `/admin.html` for simplicity. Session-based login middleware is planned for a future version.
