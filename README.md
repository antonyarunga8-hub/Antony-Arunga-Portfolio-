# Antony Arunga's Portfolio 2026

**Full-Stack Software Engineer | AI Software Engineer — 3+ Years of Professional Experience**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Profile](https://img.shields.io/badge/GitHub-antonyarunga8--hub-181717?style=flat&logo=github)](https://github.com/antonyarunga8-hub)
[![Live Portfolio](https://img.shields.io/badge/Live--Demo-myportfolio--202--6.netlify.app-blue?style=flat&logo=netlify)](https://myportfolio-202-6.netlify.app/)
[![ArungaStudio](https://img.shields.io/badge/Ecosystem-ArungaStudio-4F46E5?style=flat)](https://arunga-studio.web.app/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=flat&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)

Recruiter-ready full-stack engineering portfolio connecting **Antony Arunga's** personal engineering profile (**3+ Years of Professional Experience**), software & AI project walkthroughs, and the **ArungaStudio** commercial product ecosystem. Built with a Flask 3.0 REST API backend and a static HTML/CSS/JS frontend deployed on Netlify.

---

### 🌐 Quick Navigation
- 🏠 **[Live Web App](https://myportfolio-202-6.netlify.app/)**
- 📂 **[GitHub Repositories](https://github.com/antonyarunga8-hub?tab=repositories)**
- 👨‍💻 **[Developer Profile](https://github.com/antonyarunga8-hub)**
- 📜 **[MIT License](LICENSE)**

---

## 🖼️ Application Navigation & Visual Showcase

### 📱 Portfolio App Navigation Pages

<table width="100%">
  <tr>
    <td width="50%" align="center">
      <b>1. Home Page (`index.html`)</b><br><br>
      <img src="frontend/assets/images/Personal%20Portfolio%20Website%201Home.jpg" alt="Home Page" width="100%">
      <br><sub>Hero banner, bio profile, statistics counter & tech stack</sub>
    </td>
    <td width="50%" align="center">
      <b>2. About Page (`about.html`)</b><br><br>
      <img src="frontend/assets/images/Personal%20Portfolio%20Website%202About.jpg" alt="About Page" width="100%">
      <br><sub>Experience timeline, AI/ML background & skills radar</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>3. Projects Page (`projects.html`)</b><br><br>
      <img src="frontend/assets/images/Personal%20Portfolio%20Website%203%20Projects.jpg" alt="Projects Page" width="100%">
      <br><sub>Dynamic project grid, tech filter tags & gallery modal</sub>
    </td>
    <td width="50%" align="center">
      <b>4. Contact Page (`contact.html`)</b><br><br>
      <img src="frontend/assets/images/Personal%20Portfolio%20Website%204%20Contact.jpg" alt="Contact Page" width="100%">
      <br><sub>Interactive contact form, backend validation & social links</sub>
    </td>
  </tr>
</table>

---

### 🚀 Featured Application Projects Gallery

<table width="100%">
  <tr>
    <td width="50%" align="center">
      <b>🎓 Global Education Platform (Home)</b><br><br>
      <img src="frontend/assets/images/Global%20Education%20Platform%201%20Home.jpg" alt="Global Education Platform Home" width="100%">
    </td>
    <td width="50%" align="center">
      <b>🎓 Global Education Platform (About)</b><br><br>
      <img src="frontend/assets/images/Global%20Education%20Platform%202%20About%20us.jpg" alt="Global Education Platform About" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>🦁 Wild Safari Tours</b><br><br>
      <img src="frontend/assets/images/wild-safari-tours-logo.webp" alt="Wild Safari Tours" width="50%">
    </td>
    <td width="50%" align="center">
      <b>☕ Lmonde Cafe</b><br><br>
      <img src="frontend/assets/images/Modern%20Cafe%20Commerce%20Platform1%20Home.jpg" alt="Lmonde Cafe" width="100%">
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <b>🏛️ Ubbaga Foundation</b><br>
      <sub>Non-profit foundation platform with M-Pesa donation processing and admin portal. Imagery removed from public preview.</sub>
    </td>
  </tr>
</table>

---

## 🚀 Features

- **Public site**: home, about, projects, certifications, user guides, walkthroughs, communications, support and contact pages, in light and dark themes.
- **Featured slideshow**: autoplay, pause, swipe, keyboard and category filters. Pinned projects lead; featured projects are shuffled daily.
- **Content management**: projects, experience, education, learning, certificates, skills, guides, SEO text and site settings, with drafts, ordering and restore.
- **Leads (CRM)**: every enquiry joins a lead with stages, notes, follow-ups, history, matching projects and a suggested reply.
- **Content plan**: drafts posts from published projects. It never posts for you.
- **Security centre**: real sign-in, rate-limit, probe and error events with severity, guidance and investigation notes.
- **Ynot**: answers from the published portfolio in English, Kiswahili, French and Spanish, by text or voice. It runs in the browser and says when it does not know.
- **Contact delivery**: `PENDING`, `ACCEPTED`, `DELIVERED` and `FAILED`. A message becomes `DELIVERED` only when an administrator confirms it arrived.
- **Résumé gate**: `SHOW_RESUME_SECTION` in `frontend/js/config.js` (currently `false`).

## 📁 Project Structure

```
frontend/
  *.html                   Pages. Shared parts between <!-- name --> markers are generated.
  admin-console.html       CMS, leads, content plan, visits and security (/admin/console)
  admin.html               Live visit feed and inbox (/admin)
  admin-audit-logs.html    Email delivery log (/admin/audit-logs)
  css/site.css             Design system
  css/tailwind.css         Compiled utilities; do not edit
  js/catalog-data.js       Projects, certificates, skills, learning, guides and SEO text
  js/experience-data.js    Employment and education records
  js/content-store.js      Shipped content first, then whatever the CMS has published
  js/ui.js                 Templates used by the pages and by the build script
  js/ynot-engine.js        Ynot's answers; js/chatbot.js is its window
backend/
  app.py, config.py        Application factory and settings
  models.py, migrations.py Tables and reversible migrations
  routes.py                Public API, contact delivery and inbox
  admin_routes.py          CMS, CRM, planner, security and analytics API
  content.py, crm.py, security.py, github_stats.py
  seed/content.json        Generated from the frontend data files
  tests/                   pytest suite
scripts/
  build_seed.mjs           Data files to backend/seed/content.json
  build_site.mjs           Shared page parts, prerendered lists and sitemap
  check_site.mjs           Links, assets, content policy and Ynot answers
docs/                      Baseline, regression checklist and content corrections
```

## 🛠️ Tech Stack

**Frontend:**
- HTML5
- CSS3 (with Tailwind CSS)
- Vanilla JavaScript (ES6+)

**Backend:**
- Python 3.11
- Flask 3.0
- SQLAlchemy
- Flask-CORS

**Database:**
- SQLite (default)
- PostgreSQL (production recommended)
- MySQL (supported)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Python 3.11
- pip (Python package manager)
- Git (optional, for version control)

## 🔧 Installation & Setup

### 1. Clone or Download the Repository

```bash
# If using Git
git clone <repository-url>
cd "Antony arunga's portfolio 2026"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create environment file (optional)
cp .env.example .env
# Edit .env file with your configurations
```

### 3. Initialize Database

```bash
# Still in the backend directory
# The database will be created automatically when you run the app
# Portfolio content is seeded at the same time.
```

### 4. Run the Backend Server

```bash
# Make sure you're in the backend directory
python app.py
```

The backend server will start at `http://localhost:5000`

### 5. Frontend Setup

```bash
# Open a new terminal
# Navigate to the frontend directory
cd frontend

# Open index.html in your browser
# Option 1: Direct file access
# Simply double-click index.html

# Option 2: Use a local server (recommended)
# If you have Python installed:
python -m http.server 8000
# Then visit http://localhost:8000

# Or use any other local server like Live Server (VS Code extension)
```

## 🎯 Usage

### Accessing the Portfolio

1. **Frontend**: Open `http://localhost:8000` (or your local server address)
2. **Backend API**: Available at `http://localhost:5000/api`

### API Endpoints

Public:

- `GET /api/health`, `GET /api/content`, `GET /api/stats/github`
- `GET /api/projects`, `GET /api/projects/<id>`
- `POST /api/contact`, `POST /api/analytics/track`, `GET /api/analytics/stats`

Admin (`Authorization: Bearer <token>`; tokens in the URL are not accepted):

- `POST /api/admin/login`, `GET /api/admin/verify`, `POST /api/admin/logout`
- `/api/admin/content`, `/content/schema`, `/content/<id>`, `/content/<id>/reset`, `/content/reorder`
- `/api/admin/leads`, `/leads/<id>`, `/leads/<id>/activities`, `/activities/<id>/done`, `/crm/summary`
- `/api/admin/plan`, `/plan/generate`, `/plan/<id>`
- `/api/admin/security/events`, `/security/events/<id>`, `/security/summary`, `/activity`, `/analytics`
- `/api/admin/audit-logs`, `/audit-logs/<id>/retry`, `/audit-logs/<id>/confirm`, `/audit-logs/export`
- `POST /api/projects`, `/api/contacts`, `/api/contacts/export`, `/api/analytics/visits`, `/api/analytics/live`

### Checks

```bash
cd backend && pip install -r requirements-dev.txt && python -m pytest
node scripts/check_site.mjs
```

## 🔐 Environment Variables

Copy `backend/.env.example` to `backend/.env`; it explains every variable. In production set
at least `SECRET_KEY`, `DATABASE_URL` (PostgreSQL), `ADMIN_PASSWORD_HASH` or `ADMIN_PASSWORD`,
and `ADMIN_SESSION_SECRET`. **There is no default admin password: sign-in stays off until one is set.**

## 📊 Database

Migrations run when the app starts and only add tables and columns. By hand, from `backend/`:

```bash
python migrations.py upgrade
python migrations.py            # show what has been applied
python migrations.py downgrade       # undo the latest one, including the data in its tables
```

## 🚀 Deployment

1. Back up the production database.
2. Set the variables above on Render, then deploy the backend. Migrations and content seeding run at start.
3. Deploy the frontend on Netlify. `netlify.toml` holds the routes, headers and caching.
4. Sign in at `/admin/console` and check System health.

## 🎨 Customization

Use `/admin/console` for everyday changes. To change what ships with the site, edit
`frontend/js/catalog-data.js` or `experience-data.js`, then run:

```bash
node scripts/build_seed.mjs
node scripts/build_site.mjs
```

Items edited in the console are never overwritten by a later deploy.

## 🐛 Troubleshooting

**CORS Issues:**
- Ensure Flask-CORS is installed
- Check CORS configuration in `config.py`

**Database Connection:**
- Verify DATABASE_URL in `.env`
- Ensure database file has write permissions

**API Not Loading:**
- Confirm backend is running on port 5000
- Check browser console for errors
- Verify API_BASE_URL in `config.js`

## 📝 License

This project is licensed under the [MIT License](LICENSE) — feel free to use and adapt this project for your own portfolio!

## 👤 Author

**Antony Arunga**

## 🙏 Acknowledgments

- Tailwind CSS for the styling framework
- Flask for the backend framework
- All open-source contributors

---

**Need Help?** Check the issues section or contact via the portfolio contact form.
