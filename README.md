# Youssef Errachid - Portfolio

![Portfolio Preview](./public/images/profile.png)

Welcome to the source code for my personal portfolio! I'm Youssef Errachid, a Full-Stack Developer specializing in building exceptional digital experiences. This portfolio showcases my journey, skills, and the projects I've built.

## 🚀 Tech Stack

This portfolio was originally built with pure HTML, CSS, and vanilla JavaScript, and has been successfully migrated to a modern **React** application powered by **Vite**.

*   **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Styling:** Vanilla CSS (Custom design system, CSS Variables)
*   **Animations:** [GSAP](https://gsap.com/) (GreenSock Animation Platform) for complex sequences and native CSS for micro-interactions
*   **CMS Backend:** [Spring Boot 3](https://spring.io/projects/spring-boot) (Java 21), Spring Security + JWT, Spring Data JPA, MySQL
*   **Deployment:** [Netlify](https://www.netlify.com/) (frontend) + any Java 21 host for the backend
*   **Form Handling:** Netlify Forms

## ✨ Features

*   **Interactive Hero Section:** Dynamic typewriter effect and a custom GSAP-powered logo scramble animation.
*   **Custom Micro-Interactions:** Smooth scroll-reveal animations using Intersection Observer logic and an ambient mouse-tracking glow effect.
*   **Project Showcase:** Dynamic filtering system to sort projects by technology (Python / AI, Java, JavaScript, C++).
*   **Profiles Section:** Tabbed panel showcasing GitHub activity, HackerRank progress, Stack Overflow reputation, Docker Hub repositories, and completed courses, all backed by build-time snapshots or manual data.
*   **Developer Network:** Curated directory of developers from my circle with skills, links, and optional detail modals.
*   **Responsive Design:** Fully fluid layout that works seamlessly across desktop, tablet, and mobile devices with a custom off-canvas navigation menu.
*   **Visual Admin CMS:** Sign in at `/admin`, toggle **Edit Mode**, and edit the live portfolio in place (text, links, buttons, images) with a floating toolbar for Save, Cancel, Preview and Logout. Manage manual projects (create, edit, reorder, publish/unpublish, feature, delete, upload images). Content is stored in MySQL and rendered from the API for all visitors; bundled defaults in `src/data/defaultContent.js` keep the public page working when the API is unreachable.
*   **Functional Contact Form:** Built-in form using Netlify's serverless form handling.

## 💻 Local Development

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Youssef-Errachid/portfolio-website.git
    cd portfolio-website
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    In development, Vite proxies `/api` and `/uploads` to `VITE_BACKEND_ORIGIN` (default `http://localhost:8080`).

4.  **Open in your browser:**
    *   Public portfolio: `http://localhost:5173`
    *   Admin login: `http://localhost:5173/admin`

### Visual Admin CMS Backend

The CMS backend lives in `backend/` and requires **Java 21+**, **Maven 3.9+**, and **MySQL 8**.

1.  **Create the database and user** (defaults match `application.yml`):
    ```sql
    CREATE DATABASE portfolio_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    CREATE USER 'portfolio'@'localhost' IDENTIFIED BY 'portfolio';
    GRANT ALL PRIVILEGES ON portfolio_cms.* TO 'portfolio'@'localhost';
    FLUSH PRIVILEGES;
    ```
    Hibernate creates/updates the tables on startup (`ddl-auto: update`) and seeds the admin user, site content and manual projects only when they do not exist yet. Back up the database before deploying schema-changing updates.

2.  **Start the backend** from `backend/`:
    ```bash
    mvn spring-boot:run
    # or: mvn -DskipTests package && java -jar target/portfolio-cms-1.0.0.jar
    ```

3.  **Log in** at `http://localhost:5173/admin`. The first-run development defaults are `admin` / `admin123`. **Change them before exposing the backend publicly.**

**Backend environment variables** (all optional for local development):

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVER_PORT` | `8080` | HTTP port |
| `DB_URL` | `jdbc:mysql://localhost:3306/portfolio_cms?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&characterEncoding=utf8` | JDBC URL |
| `DB_USERNAME` / `DB_PASSWORD` | `portfolio` / `portfolio` | Database credentials |
| `JWT_SECRET` | development-only value | HMAC signing secret; use a random 48+ character secret in production |
| `JWT_EXPIRATION_HOURS` | `8` | Admin session lifetime |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | `admin` / `admin123` | Admin account created only on first run when `admin_users` is empty |
| `UPLOADS_DIR` | `./uploads` | Directory for uploaded images (served at `/uploads/**`) |
| `UPLOAD_MAX_BYTES` | `5242880` (5 MB) | Maximum upload size |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated allowed frontend origins |
| `MAX_UPLOAD_SIZE` / `MAX_REQUEST_SIZE` | `5MB` / `6MB` | Spring multipart limits |

Uploads are validated by content (magic bytes: JPEG, PNG, WebP, GIF only — no SVG), stored under random names, and limited to 5 MB. Uploaded paths are draft-only until **Save Changes** is clicked.

**Frontend environment variables:**

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Optional backend origin baked into the frontend build when it is served from a different origin than the backend; `/uploads/...` paths are prefixed with it. Leave empty when using the Vite dev proxy or a same-origin reverse proxy. |
| `VITE_BACKEND_ORIGIN` | Dev-server proxy target for `/api` and `/uploads` (default `http://localhost:8080`). |

**API overview:**

| Method & path | Auth | Description |
| --- | --- | --- |
| `GET /api/health` | public | Health check |
| `GET /api/content` | public | Published site content + published projects + version |
| `GET /api/projects`, `GET /api/projects/{id}` | public | Published manual projects |
| `POST /api/auth/login`, `GET /api/auth/me` | login / Bearer | Admin login and session check |
| `GET`/`PUT /api/admin/content` | Bearer admin | Read/save content document (with version check) |
| `PUT /api/admin/portfolio` | Bearer admin | Atomic save of content + full project list (with version check) |
| `GET`/`POST /api/admin/projects`, `PUT`/`DELETE /api/admin/projects/{id}` | Bearer admin | Manual project CRUD |
| `PUT /api/admin/projects/reorder` | Bearer admin | Reorder all projects |
| `POST /api/admin/uploads` | Bearer admin | Upload an image (`multipart/form-data`, field `file`) |
| `GET /uploads/{filename}` | public | Serve uploaded image |

Manual CMS projects are kept separately from the static snapshots for GitHub/HackerRank/Stack Overflow/Docker Hub; API-driven statistics and platform activity remain read-only on the public site.

### GitHub Data

The build refreshes a static GitHub snapshot from the account's public repositories. `GITHUB_TOKEN` is optional and enables the full contribution calendar, pinned repositories, and project details. Set it in `.env.local` for local development or as a Netlify build environment variable for deployed builds.

If the refresh fails, the build keeps any existing snapshot and continues. If there is no snapshot, the GitHub sections show an unavailable state. Set `REQUIRE_GITHUB_TOKEN=1` to make the build require a token and fail if the refresh fails.

### Stack Overflow Data

The build fetches your Stack Overflow profile (user ID 27313124) using the Stack Exchange API v2.3 and saves a static snapshot to `public/stackoverflow-data.json`. No browser calls the API — it's build-time only.

Endpoints used (all GET, `site=stackoverflow`):
- `/users/27313124` — profile, reputation, badges, counts
- `/users/27313124/top-tags` — top tags by score
- `/users/27313124/answers?order=desc&sort=votes&pagesize=5` — top answers with question titles

Optional: set `STACKEXCHANGE_KEY` (in `.env.local` or Netlify env) to raise quota from 300 to 10,000 requests/day. The script uses 10s timeout, one retry, and respects API `backoff`. On any error or missing user, it falls back to `src/data/stackoverflow.manual.json` and exits 0 — never fails the build.

### HackerRank Data

The build fetches HackerRank profile data (badges, scores/Elo, submission histories, and recent challenges) from HackerRank's REST endpoints and merges it with the manually maintained `src/data/hackerrank.manual.json`. Certificates come only from the manual file. The result is saved to `public/hackerrank-data.json`; no browser calls HackerRank directly. If the API fails or validation fails, the script keeps the existing snapshot or falls back to the manual data and exits 0 — never fails the build.

### Docker Hub Data

The build fetches the Docker Hub profile and public repositories for `errachid` from the Docker Hub REST API v2 and saves a static snapshot to `public/dockerhub-data.json`. No browser calls `hub.docker.com` directly. If the fetch fails, the script keeps the existing snapshot and exits 0 — never fails the build.

### Other Data

Courses and Developer Network data are manual JSON files in `src/data/` (`courses.manual.json` and `network.manual.json`) with no API fetching; see `src/data/README.md` for their structure and update instructions.

## 📜 NPM Scripts

*   `npm run dev` — runs the fetch wrapper, then starts the Vite dev server.
*   `npm run build` — runs the fetch wrapper with `--force`, then builds for production.
*   `npm run preview` — previews the production build locally.
*   `npm run lint` — runs oxlint.
*   `npm run github:fetch` — force-refreshes `public/github-data.json`.
*   `npm run hackerrank:fetch` — force-refreshes `public/hackerrank-data.json`.
*   `npm run stackoverflow:fetch` — force-refreshes `public/stackoverflow-data.json`.
*   `npm run dockerhub:fetch` — force-refreshes `public/dockerhub-data.json`.

## 📂 Project Structure

*   `public/`: Contains static assets like images, the CV file, and build-time generated snapshots (ignored by git).
*   `src/components/`: Reusable React components for each section of the page (Hero, About, Experience, Skills, Contact, etc.).
*   `src/features/admin/`: Visual Admin CMS frontend (auth/content/edit contexts, `/admin` login page, in-place editable text/link/image controls, toolbar, project editor, admin services and styles).
*   `backend/`: Spring Boot + MySQL CMS backend (JWT auth, content/project persistence, uploads, validation, first-run seed).
*   `src/features/`: Feature modules for the Projects and Profiles sections (`github`, `hackerrank`, `stackoverflow`, `dockerhub`, `courses`, `network`, `profile-switcher`).
*   `src/data/`: Project definitions, site metadata, and manually maintained JSON data.
*   `src/hooks/`: Custom React hooks for animations and scroll behavior (`useReveal`, `useTypewriter`, `useSectionRestore`).
*   `src/animations/`: Centralized GSAP setup and helpers.
*   `src/utils/`: Shared utilities (e.g. URL validation).
*   `src/index.css`: Global styles and design system tokens.
*   `scripts/`: Build-time fetch and shaping scripts for GitHub, HackerRank, Stack Overflow, and Docker Hub, plus the `fetch-all.mjs` wrapper.

## 📬 Contact

Feel free to reach out if you're looking for a developer, have a question, or just want to connect!

*   **Email:** yousseferrachid91@gmail.com
*   **LinkedIn:** [youssef-errachid](https://linkedin.com/in/youssef-errachid)
*   **GitHub:** [Youssef-Errachid](https://github.com/Youssef-Errachid)

---
*Designed & Built with passion by Youssef Errachid.*
