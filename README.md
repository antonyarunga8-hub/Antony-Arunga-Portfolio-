# Antony Arunga's Portfolio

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

## 🖼️ The site

| Home | Projects |
| --- | --- |
| ![Home page](frontend/assets/images/projects/portfolio-platform/home-desktop.jpg) | ![Project collection](frontend/assets/images/projects/portfolio-platform/projects-desktop.jpg) |

## 📂 Projects

25 projects, each with its own page, real screenshots where they exist, and its honest status. Eight of them:

<table>
  <tr>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/arungastudio-platform"><img src="frontend/assets/images/projects/arungastudio-platform/cover-sm.jpg" alt="ArungaStudio cover" width="100%"></a><br><b>ArungaStudio</b><br><sub>Live. Private Repository</sub></td>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/cheers-hotel-pos"><img src="frontend/assets/images/projects/cheers-hotel-pos/cover-sm.jpg" alt="Cheers Hotel POS cover" width="100%"></a><br><b>Cheers Hotel POS</b><br><sub>In daily use. Private Repository</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/ai4smes-africa"><img src="frontend/assets/images/projects/ai4smes-africa/cover-sm.jpg" alt="AI4SMEs cover" width="100%"></a><br><b>AI4SMEs</b><br><sub>Public demo, app in development</sub></td>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/growai"><img src="frontend/assets/images/projects/growai/cover-sm.jpg" alt="GrowAI cover" width="100%"></a><br><b>GrowAI</b><br><sub>Tested, not deployed</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/ynot-trade-ai"><img src="frontend/assets/images/projects/ynot-trade-ai/cover-sm.jpg" alt="Ynot Trade AI cover" width="100%"></a><br><b>Ynot Trade AI</b><br><sub>Early development, simulated money</sub></td>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/search-it"><img src="frontend/assets/images/projects/search-it/cover-sm.jpg" alt="Search-it cover" width="100%"></a><br><b>Search-it</b><br><sub>Tested, not deployed</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/ynot-os"><img src="frontend/assets/images/projects/ynot-os/cover-sm.jpg" alt="Ynot OS cover" width="100%"></a><br><b>Ynot OS</b><br><sub>Early prototype</sub></td>
    <td width="50%"><a href="https://myportfolio-202-6.netlify.app/projects/securepay-fintech"><img src="frontend/assets/images/projects/securepay-fintech/cover-sm.jpg" alt="SecurePay cover" width="100%"></a><br><b>SecurePay</b><br><sub>In development. Private Repository</sub></td>
  </tr>
</table>

**[Full project catalogue](docs/PROJECT_CATALOGUE.md)** · [Screenshots and covers](docs/ASSET_INDEX.md) · [How to add or update a project](docs/PROJECT_GUIDE.md)

Projects marked *Private Repository* are real. Their source is not public, so they are shown through their project page only.

---

## 🚀 Features

- **Public site**: home, about, projects, certifications, user guides, walkthroughs, communications, support and contact pages, in light and dark themes.
- **Project pages**: one page per project with its logo, cover, gallery, capabilities, evidence and known limits. Search and 13 category filters on the collection.
- **Private projects**: listed with their status and never with a repository address. The site check, the CMS and the API each enforce it.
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
  projects/                One generated page per project
  assets/images/brand/     Logos; assets/images/projects/ holds covers and screenshots
  js/projects-data.js      Project registry: the one place project facts are written
  js/catalog-data.js       Certificates, skills, learning, guides and SEO text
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
  build_site.mjs           Shared page parts, project pages, lists, sitemap and catalogue
  build_media.mjs          Covers, screenshots and the asset index
  check_site.mjs           Links, assets, private addresses, content policy and Ynot answers
docs/                      Project guide and catalogue, asset index, baseline and corrections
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
git clone https://github.com/antonyarunga8-hub/Antony-Arunga-Portfolio-.git
cd Antony-Arunga-Portfolio-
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
# Simply double-click index.html (project pages need Option 2)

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
`frontend/js/projects-data.js`, `catalog-data.js` or `experience-data.js`, then run:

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

This project is licensed under the [MIT License](LICENSE) — feel free to use and adapt the code for your own portfolio. Names, logos and screenshots belong to their owners.

## 👤 Author

**Antony Arunga**

## 🙏 Acknowledgments

- Tailwind CSS for the styling framework
- Flask for the backend framework
- All open-source contributors

---

**Need Help?** Check the issues section or contact via the portfolio contact form.
