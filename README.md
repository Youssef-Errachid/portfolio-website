# Youssef Errachid - Portfolio

![Portfolio Preview](./public/images/profile.png)

Welcome to the source code for my personal portfolio! I'm Youssef Errachid, a Full-Stack Developer specializing in building exceptional digital experiences. This portfolio showcases my journey, skills, and the projects I've built.

## 🚀 Tech Stack

This portfolio was originally built with pure HTML, CSS, and vanilla JavaScript, and has been successfully migrated to a modern **React** application powered by **Vite**.

*   **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Styling:** Vanilla CSS (Custom design system, CSS Variables)
*   **Animations:** [GSAP](https://gsap.com/) (GreenSock Animation Platform) for complex sequences and native CSS for micro-interactions
*   **Deployment:** [Netlify](https://www.netlify.com/)
*   **Form Handling:** Netlify Forms

## ✨ Features

*   **Interactive Hero Section:** Dynamic typewriter effect and a custom GSAP-powered logo scramble animation.
*   **Custom Micro-Interactions:** Smooth scroll-reveal animations using Intersection Observer logic and an ambient mouse-tracking glow effect.
*   **Project Showcase:** Dynamic filtering system to sort projects by technology (Python / AI, Java, JavaScript, C++).
*   **Profiles Section:** Tabbed panel showcasing GitHub activity, HackerRank progress, Stack Overflow reputation, Docker Hub repositories, and completed courses, all backed by build-time snapshots or manual data.
*   **Developer Network:** Curated directory of developers from my circle with skills, links, and optional detail modals.
*   **Responsive Design:** Fully fluid layout that works seamlessly across desktop, tablet, and mobile devices with a custom off-canvas navigation menu.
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

4.  **Open in your browser:**
    Navigate to `http://localhost:5173`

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
