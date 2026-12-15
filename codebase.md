# .github/workflows/daily-rebuild.yml

```yml
# Rebuilds the site once a day so the GitHub data
# (contributions, activity, stars...) stays fresh without a new commit.
# Works with any host that provides a deploy hook URL (Netlify, Vercel, etc.).
# Needs a repo secret DEPLOY_HOOK_URL (see setup steps).
name: Daily rebuild

on:
  schedule:
    - cron: "17 5 * * *" # every day at 05:17 UTC
  workflow_dispatch: # also lets you trigger it by hand from the Actions tab

jobs:
  rebuild:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger deploy hook
        env:
          HOOK: ${{ secrets.DEPLOY_HOOK_URL }}
        run: |
          if [ -z "$HOOK" ]; then
            echo "DEPLOY_HOOK_URL secret is not set" && exit 1
          fi
          curl -fsS -X POST -d '{}' "$HOOK"
```

# .gitignore

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Generated at build time by scripts/fetch-all.mjs
public/github-data.json
public/hackerrank-data.json
public/stackoverflow-data.json
public/dockerhub-data.json

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```

# .idea/.gitignore

```
# Default ignored files
/shelf/
/workspace.xml
# Markdown personal settings
/markdown.xml
# Editor-based HTTP Client requests
/httpRequests/
# Ignored default folder with query files
/queries/
# Datasource local storage ignored files
/dataSources/
/dataSources.local.xml

```

# .idea/misc.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="ProjectRootManager" version="2" languageLevel="JDK_25" default="true" project-jdk-name="25" project-jdk-type="JavaSDK">
    <output url="file://$PROJECT_DIR$/out" />
  </component>
</project>
```

# .idea/modules.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="ProjectModuleManager">
    <modules>
      <module fileurl="file://$PROJECT_DIR$/.idea/portfolio-website.iml" filepath="$PROJECT_DIR$/.idea/portfolio-website.iml" />
    </modules>
  </component>
</project>
```

# .idea/portfolio-website.iml

```iml
<?xml version="1.0" encoding="UTF-8"?>
<module type="JAVA_MODULE" version="4">
  <component name="NewModuleRootManager" inherit-compiler-output="true">
    <exclude-output />
    <content url="file://$MODULE_DIR$" />
    <orderEntry type="inheritedJdk" />
    <orderEntry type="sourceFolder" forTests="false" />
  </component>
</module>
```

# .idea/vcs.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="VcsDirectoryMappings">
    <mapping directory="" vcs="Git" />
  </component>
</project>
```

# .idea/workspace.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="AutoImportSettings">
    <option name="autoReloadType" value="SELECTIVE" />
  </component>
  <component name="ChangeListManager">
    <list default="true" id="454dcc27-d97a-4de8-9e1c-3a90352e247a" name="Changes" comment="" />
    <option name="SHOW_DIALOG" value="false" />
    <option name="HIGHLIGHT_CONFLICTS" value="true" />
    <option name="HIGHLIGHT_NON_ACTIVE_CHANGELIST" value="false" />
    <option name="LAST_RESOLUTION" value="IGNORE" />
  </component>
  <component name="Git.Settings">
    <option name="RECENT_GIT_ROOT_PATH" value="$PROJECT_DIR$" />
  </component>
  <component name="NextEditCompletionFeaturesState">
    <decayedCancelled>
      <entry key="MS100" value="1.0" />
      <entry key="MS500" value="1.0009864961175672" />
      <entry key="S2" value="1.620957209911234" />
      <entry key="S5" value="3.403502122741252" />
      <entry key="S10" value="4.79278521629412" />
      <entry key="S30" value="6.147951352591626" />
      <entry key="S60" value="6.557481207158665" />
      <entry key="M2" value="6.774453932679885" />
      <entry key="M5" value="6.908731184055109" />
      <entry key="M10" value="6.9550039649505475" />
      <entry key="M15" value="6.994618510474593" />
      <entry key="M30" value="7.840516359182533" />
      <entry key="H1" value="12.370687414693098" />
      <entry key="H2" value="22.49265886135709" />
      <entry key="H4" value="42.029293898766696" />
      <entry key="D1" value="139.25314014158263" />
      <entry key="W1" value="193.27562440313736" />
    </decayedCancelled>
    <decayedSelected>
      <entry key="MS100" value="2.3407864582269825E-14" />
      <entry key="MS500" value="0.0018787645598921385" />
      <entry key="S2" value="0.20819394272013728" />
      <entry key="S5" value="0.5338106522436235" />
      <entry key="S10" value="0.7306234681719603" />
      <entry key="S30" value="0.9006675985667632" />
      <entry key="S60" value="0.9490350881641644" />
      <entry key="M2" value="0.9741843193996526" />
      <entry key="M5" value="0.989592633898853" />
      <entry key="M10" value="0.9947827068756538" />
      <entry key="M15" value="0.996518773088402" />
      <entry key="M30" value="0.9982578690340497" />
      <entry key="H1" value="0.9991285548086641" />
      <entry key="H2" value="0.9995641824358574" />
      <entry key="H4" value="0.999782067470635" />
      <entry key="D1" value="0.9999636746130979" />
      <entry key="W1" value="0.9999948105782244" />
    </decayedSelected>
    <decayedShown>
      <entry key="MS100" value="0.11907974975549232" />
      <entry key="MS500" value="0.654823204704856" />
      <entry key="S2" value="1.6553551225237222" />
      <entry key="S5" value="3.8071074671977776" />
      <entry key="S10" value="5.437931704346889" />
      <entry key="S30" value="7.013935318021382" />
      <entry key="S60" value="7.48826936676937" />
      <entry key="M2" value="7.739277441381284" />
      <entry key="M5" value="7.894521057177724" />
      <entry key="M10" value="7.9478753649458875" />
      <entry key="M15" value="7.989859673296729" />
      <entry key="M30" value="8.838113474613595" />
      <entry key="H1" value="13.369426191684886" />
      <entry key="H2" value="23.491959847982947" />
      <entry key="H4" value="43.02887206911669" />
      <entry key="D1" value="140.25300599443779" />
      <entry key="W1" value="194.2756004098958" />
    </decayedShown>
  </component>
  <component name="ProjectColorInfo">{
  &quot;associatedIndex&quot;: 2,
  &quot;fromUser&quot;: false
}</component>
  <component name="ProjectId" id="3NCTluJMbQiOhD685dvbVOVjo2x" />
  <component name="ProjectViewState">
    <option name="hideEmptyMiddlePackages" value="true" />
    <option name="showLibraryContents" value="true" />
  </component>
  <component name="PropertiesComponent">{
  &quot;keyToString&quot;: {
    &quot;ModuleVcsDetector.initialDetectionPerformed&quot;: &quot;true&quot;,
    &quot;RunOnceActivity.ShowReadmeOnStart&quot;: &quot;true&quot;,
    &quot;RunOnceActivity.git.unshallow&quot;: &quot;true&quot;,
    &quot;RunOnceActivity.typescript.service.memoryLimit.init&quot;: &quot;true&quot;,
    &quot;git-widget-placeholder&quot;: &quot;developer&quot;,
    &quot;kotlin-language-version-configured&quot;: &quot;true&quot;,
    &quot;last_opened_file_path&quot;: &quot;/home/youssef/Desktop/portfolio-website&quot;,
    &quot;node.js.detected.package.eslint&quot;: &quot;true&quot;,
    &quot;node.js.detected.package.tslint&quot;: &quot;true&quot;,
    &quot;node.js.selected.package.eslint&quot;: &quot;(autodetect)&quot;,
    &quot;node.js.selected.package.tslint&quot;: &quot;(autodetect)&quot;,
    &quot;nodejs_package_manager_path&quot;: &quot;npm&quot;
  }
}</component>
  <component name="SharedIndexes">
    <attachedChunks>
      <set>
        <option value="bundled-jdk-30f59d01ecdd-20b81b3600b3-intellij.indexing.shared.core-IU-263.8311.190" />
        <option value="bundled-js-predefined-d6986cc7102b-9f26556bf277-JavaScript-IU-263.8311.190" />
      </set>
    </attachedChunks>
  </component>
  <component name="TaskManager">
    <task active="true" id="Default" summary="Default task">
      <changelist id="454dcc27-d97a-4de8-9e1c-3a90352e247a" name="Changes" comment="" />
      <created>1796750203778</created>
      <option name="number" value="Default" />
      <option name="presentableId" value="Default" />
      <updated>1796750203778</updated>
    </task>
    <servers />
  </component>
  <component name="TypeScriptGeneratedFilesManager">
    <option name="version" value="3" />
  </component>
</project>
```

# .oxlintrc.json

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}

```

# index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Youssef Errachid | Full-Stack Developer</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta
      name="description"
      content="Youssef Errachid is a Full-Stack Developer specializing in building exceptional digital experiences."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@300;400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
    />
    <style>
      /* Preloader - Inline for immediate display */
      #preloader {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: #0a192f; /* var(--bg-primary) */
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.6s cubic-bezier(0.645, 0.045, 0.355, 1), visibility 0.6s cubic-bezier(0.645, 0.045, 0.355, 1);
      }
      #preloader.hidden {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
      .preloader-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        text-align: center;
      }
      .preloader-logo {
        width: 64px;
        height: 64px;
        color: #64ffda; /* var(--accent) */
        animation: preloader-pulse 2.5s ease-in-out infinite;
        transform-origin: center;
      }
      @keyframes preloader-pulse {
        0%, 100% {
          transform: scale(1);
          opacity: 0.8;
        }
        50% {
          transform: scale(1.05);
          opacity: 1;
        }
      }
      .preloader-logo .logo-box {
        stroke-dasharray: 112;
        stroke-dashoffset: 112;
        animation: preloader-draw 1.2s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
      }
      .preloader-logo .logo-check {
        stroke-dasharray: 34;
        stroke-dashoffset: 34;
        animation: preloader-draw 0.8s cubic-bezier(0.645, 0.045, 0.355, 1) 0.4s forwards;
      }
      @keyframes preloader-draw {
        to {
          stroke-dashoffset: 0;
        }
      }
      .preloader-text {
        font-family: "Fira Code", monospace;
        font-size: 14px;
        color: #8892b0; /* var(--text-dark) */
        letter-spacing: 0.1em;
        text-transform: uppercase;
        opacity: 0;
        animation: preloader-fade-in 0.6s ease-out 1s forwards;
      }
      @keyframes preloader-fade-in {
        to { opacity: 1; }
      }
      .preloader-progress {
        width: 160px;
        height: 2px;
        background: #233554; /* var(--bg-tertiary) */
        border-radius: 1px;
        overflow: hidden;
        margin-top: 8px;
        opacity: 0;
        animation: preloader-fade-in 0.6s ease-out 1.2s forwards;
      }
      .preloader-progress-bar {
        width: 0%;
        height: 100%;
        background: #64ffda; /* var(--accent) */
        border-radius: 1px;
        animation: preloader-progress 1.8s cubic-bezier(0.645, 0.045, 0.355, 1) 1.4s forwards;
      }
      @keyframes preloader-progress {
        to { width: 100%; }
      }
      /* Respect prefers-reduced-motion */
      @media (prefers-reduced-motion: reduce) {
        #preloader {
          transition: none;
        }
        .preloader-logo {
          animation: none;
        }
        .preloader-logo .logo-box,
        .preloader-logo .logo-check {
          animation: none;
          stroke-dashoffset: 0;
        }
        .preloader-text,
        .preloader-progress,
        .preloader-progress-bar {
          animation: none;
          opacity: 1;
          width: 100%;
        }
      }
    </style>
  </head>
  <body>
    <!-- Preloader - Shows immediately, hidden by React when ready -->
    <div id="preloader" role="status" aria-label="Loading portfolio" aria-busy="true">
      <div class="preloader-content">
        <svg class="preloader-logo" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect class="logo-box" x="2" y="2" width="28" height="28" rx="6" stroke="currentColor" stroke-width="2" />
          <path class="logo-check" d="M8 16L14 22L24 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="preloader-text">Loading</span>
        <div class="preloader-progress" aria-hidden="true">
          <div class="preloader-progress-bar"></div>
        </div>
      </div>
    </div>
    <div id="root"></div>

    <!-- Hidden static form for Netlify form detection at deploy time -->
    <form name="contact" data-netlify="true" netlify-honeypot="bot-field" hidden>
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="bot-field" />
      <input type="text" name="firstName" />
      <input type="text" name="lastName" />
      <input type="tel" name="phone" />
      <input type="email" name="email" />
      <textarea name="message"></textarea>
    </form>

    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

```

# netlify.toml

```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

```

# package.json

```json
{
  "name": "portfolio-website",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "predev": "node scripts/fetch-all.mjs",
    "dev": "vite",
    "prebuild": "node scripts/fetch-all.mjs --force",
    "build": "vite build",
    "github:fetch": "node scripts/github/fetch.mjs --force",
    "hackerrank:fetch": "node scripts/hackerrank/fetch.mjs --force",
    "stackoverflow:fetch": "node scripts/stackoverflow/fetch.mjs --force",
    "dockerhub:fetch": "node scripts/dockerhub/fetch.mjs --force",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "@gsap/react": "^2.1.2",
    "gsap": "^3.15.1",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-icons": "^5.7.0"
  },
  "devDependencies": {
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.4",
    "dompurify": "^3.5.1",
    "jsdom": "^29.1.1",
    "oxlint": "^1.75.0",
    "vite": "^8.2.0"
  }
}

```

# public/dockerhub-data.json

```json
{
  "generatedAt": "2026-12-15T18:44:21.537Z",
  "profile": {
    "username": "errachid",
    "displayName": "YOUSSEF ERRACHID",
    "avatar": "",
    "url": "https://hub.docker.com/u/errachid",
    "publicRepos": 2,
    "totalPulls": 916,
    "totalStars": 0,
    "description": ""
  },
  "repositories": [
    {
      "name": "dlms-backend",
      "namespace": "errachid",
      "description": "",
      "isPrivate": false,
      "starCount": 0,
      "pullCount": 568,
      "lastUpdated": "2026-11-05T21:08:52.481787Z",
      "repoUrl": "https://hub.docker.com/r/errachid/dlms-backend"
    },
    {
      "name": "healthcare-app",
      "namespace": "errachid",
      "description": "",
      "isPrivate": false,
      "starCount": 0,
      "pullCount": 348,
      "lastUpdated": "2026-08-07T15:15:17.946633Z",
      "repoUrl": "https://hub.docker.com/r/errachid/healthcare-app"
    }
  ]
}
```

# public/favicon.svg

This is a file of the type: SVG Image

# public/files/Youssef-Errachid-CV.pdf

This is a binary file of the type: PDF

# public/github-data.json

```json
{"generatedAt":"2026-12-15T18:44:18.591Z","profile":{"login":"Youssef-Errachid","name":"Youssef-Errachid","avatar":"https://avatars.githubusercontent.com/u/210685089?v=4","bio":"Full Stack Java Developer | Spring Boot & React | Building secure REST APIs | Self-taught, always learning.","url":"https://github.com/Youssef-Errachid","publicRepos":42,"followers":4,"following":3,"totalStars":27},"languages":[{"name":"JavaScript","count":19,"percent":49},{"name":"Java","count":12,"percent":31},{"name":"CSS","count":2,"percent":5},{"name":"C++","count":2,"percent":5},{"name":"TypeScript","count":1,"percent":3},{"name":"HTML","count":1,"percent":3}],"latest":[{"id":"1319241253","name":"portfolio-website","description":null,"url":"https://github.com/Youssef-Errachid/portfolio-website","homepage":"https://youssef-errachid.vercel.app","language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-12-15T18:36:14Z"},{"id":"1488709206","name":"life-tracker","description":"Personal life tracker: daily notes, habits with streaks, prayers, sleep and water, with a yearly overview. Bilingual (English/Arabic, RTL). FastAPI + MongoDB + React.","url":"https://github.com/Youssef-Errachid/life-tracker","homepage":"","language":"JavaScript","stars":0,"forks":0,"pushedAt":"2026-12-08T16:09:32Z"},{"id":"1431619611","name":"intelligent-document-audio-search--system","description":"An intelligent document and audio search system that extracts text from documents, transcribes audio, and enables full-text and semantic search using RAG (Retrieval-Augmented Generation) and Large Language Models (LLMs).","url":"https://github.com/Youssef-Errachid/intelligent-document-audio-search--system","homepage":"","language":"JavaScript","stars":1,"forks":1,"pushedAt":"2026-11-27T23:33:58Z"},{"id":"1448829633","name":"Qisma","description":"Full-stack web app for managing shared expenses and settling debts within groups. Split bills equally, by amount, or by percentage, track balances, and get optimized repayment suggestions. Built with React, Spring Boot & MongoDB.","url":"https://github.com/Youssef-Errachid/Qisma","homepage":"","language":"TypeScript","stars":0,"forks":0,"pushedAt":"2026-11-12T23:33:50Z"},{"id":"1332990681","name":"Driving_License_Management_System-frontend","description":null,"url":"https://github.com/Youssef-Errachid/Driving_License_Management_System-frontend","homepage":null,"language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-11-05T21:08:47Z"},{"id":"1332991931","name":"Driving_License_Management_System-backend","description":null,"url":"https://github.com/Youssef-Errachid/Driving_License_Management_System-backend","homepage":null,"language":"Java","stars":1,"forks":0,"pushedAt":"2026-11-05T21:05:57Z"}],"pinned":[{"id":"https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System","name":"E-BANK-Bank-Management-System","description":null,"url":"https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System","homepage":null,"language":"Java","stars":1,"forks":0,"pushedAt":"2026-08-07T15:20:57Z"},{"id":"https://github.com/Youssef-Errachid/HealthCare-frontend","name":"HealthCare-frontend","description":null,"url":"https://github.com/Youssef-Errachid/HealthCare-frontend","homepage":null,"language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-07-31T16:56:56Z"},{"id":"https://github.com/Youssef-Errachid/LogiTrack-Solutions","name":"LogiTrack-Solutions","description":"LogiTrack is a full-stack logistics management app for managing clients, products, inventory, and orders. Built with Spring Boot, MySQL, JWT, and React, it provides secure role-based access and a responsive interface.","url":"https://github.com/Youssef-Errachid/LogiTrack-Solutions","homepage":"","language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-09-04T15:14:43Z"},{"id":"https://github.com/Youssef-Errachid/React-Mini-Boutique","name":"React-Mini-Boutique","description":"React shop app with product catalog, cart, filtering, routing, and validated forms — built with Props, useState, React Router, React Hook Form, and Yup.","url":"https://github.com/Youssef-Errachid/React-Mini-Boutique","homepage":"","language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-08-01T18:44:46Z"},{"id":"https://github.com/Youssef-Errachid/portfolio-website","name":"portfolio-website","description":null,"url":"https://github.com/Youssef-Errachid/portfolio-website","homepage":"https://youssef-errachid.vercel.app","language":"JavaScript","stars":1,"forks":0,"pushedAt":"2026-12-15T18:36:14Z"},{"id":"https://github.com/ENAA-School-Student/HealthCare-Medical-Management-System","name":"HealthCare-Medical-Management-System","description":null,"url":"https://github.com/ENAA-School-Student/HealthCare-Medical-Management-System","homepage":null,"language":"Java","stars":4,"forks":0,"pushedAt":"2026-08-07T15:13:36Z"}],"repoMap":{"youssef-errachid/intelligent-document-audio-search--system":{"stars":1,"forks":1,"language":"JavaScript","pushedAt":"2026-11-27T23:33:58Z","homepage":""},"youssef-errachid/system-de-gestion-de-cours-en-line":{"stars":1,"forks":0,"language":"Java","pushedAt":"2025-11-12T23:23:06Z","homepage":null},"youssef-errachid/xtrade-app":{"stars":1,"forks":0,"language":"Java","pushedAt":"2026-02-06T16:23:05Z","homepage":null},"youssef-errachid/finpay":{"stars":1,"forks":0,"language":"Java","pushedAt":"2026-03-02T10:16:05Z","homepage":null},"youssef-errachid/e-social-systems":{"stars":1,"forks":0,"language":"Java","pushedAt":"2026-03-06T15:13:47Z","homepage":null},"youssef-errachid/e-bank-bank-management-system":{"stars":1,"forks":0,"language":"Java","pushedAt":"2026-08-07T15:20:57Z","homepage":null},"youssef-errachid/calculator-project":{"stars":0,"forks":0,"language":"JavaScript","pushedAt":"2025-09-29T09:38:17Z","homepage":null},"youssef-errachid/math-quiz-game":{"stars":0,"forks":0,"language":"C++","pushedAt":"2025-05-08T09:09:48Z","homepage":null},"youssef-errachid/rock-paper-scissrock-paper-scissors-gameors-game":{"stars":0,"forks":0,"language":"C++","pushedAt":"2025-05-07T14:20:59Z","homepage":null}},"calendar":{"source":"graphql","total":675,"label":"in the last year","weeks":[[{"date":"2025-12-14","count":0},{"date":"2025-12-15","count":1},{"date":"2025-12-16","count":0},{"date":"2025-12-17","count":0},{"date":"2025-12-18","count":0},{"date":"2025-12-19","count":0},{"date":"2025-12-20","count":0}],[{"date":"2025-12-21","count":0},{"date":"2025-12-22","count":0},{"date":"2025-12-23","count":0},{"date":"2025-12-24","count":0},{"date":"2025-12-25","count":0},{"date":"2025-12-26","count":0},{"date":"2025-12-27","count":0}],[{"date":"2025-12-28","count":0},{"date":"2025-12-29","count":0},{"date":"2025-12-30","count":0},{"date":"2025-12-31","count":0},{"date":"2026-01-01","count":0},{"date":"2026-01-02","count":0},{"date":"2026-01-03","count":0}],[{"date":"2026-01-04","count":0},{"date":"2026-01-05","count":0},{"date":"2026-01-06","count":0},{"date":"2026-01-07","count":0},{"date":"2026-01-08","count":0},{"date":"2026-01-09","count":0},{"date":"2026-01-10","count":0}],[{"date":"2026-01-11","count":0},{"date":"2026-01-12","count":0},{"date":"2026-01-13","count":0},{"date":"2026-01-14","count":0},{"date":"2026-01-15","count":0},{"date":"2026-01-16","count":0},{"date":"2026-01-17","count":0}],[{"date":"2026-01-18","count":0},{"date":"2026-01-19","count":0},{"date":"2026-01-20","count":0},{"date":"2026-01-21","count":0},{"date":"2026-01-22","count":1},{"date":"2026-01-23","count":0},{"date":"2026-01-24","count":0}],[{"date":"2026-01-25","count":0},{"date":"2026-01-26","count":1},{"date":"2026-01-27","count":0},{"date":"2026-01-28","count":0},{"date":"2026-01-29","count":0},{"date":"2026-01-30","count":0},{"date":"2026-01-31","count":0}],[{"date":"2026-02-01","count":5},{"date":"2026-02-02","count":0},{"date":"2026-02-03","count":2},{"date":"2026-02-04","count":0},{"date":"2026-02-05","count":0},{"date":"2026-02-06","count":0},{"date":"2026-02-07","count":0}],[{"date":"2026-02-08","count":0},{"date":"2026-02-09","count":0},{"date":"2026-02-10","count":0},{"date":"2026-02-11","count":3},{"date":"2026-02-12","count":3},{"date":"2026-02-13","count":1},{"date":"2026-02-14","count":0}],[{"date":"2026-02-15","count":0},{"date":"2026-02-16","count":0},{"date":"2026-02-17","count":0},{"date":"2026-02-18","count":0},{"date":"2026-02-19","count":0},{"date":"2026-02-20","count":5},{"date":"2026-02-21","count":0}],[{"date":"2026-02-22","count":0},{"date":"2026-02-23","count":3},{"date":"2026-02-24","count":2},{"date":"2026-02-25","count":0},{"date":"2026-02-26","count":0},{"date":"2026-02-27","count":2},{"date":"2026-02-28","count":0}],[{"date":"2026-03-01","count":0},{"date":"2026-03-02","count":2},{"date":"2026-03-03","count":0},{"date":"2026-03-04","count":0},{"date":"2026-03-05","count":0},{"date":"2026-03-06","count":1},{"date":"2026-03-07","count":0}],[{"date":"2026-03-08","count":0},{"date":"2026-03-09","count":0},{"date":"2026-03-10","count":0},{"date":"2026-03-11","count":0},{"date":"2026-03-12","count":0},{"date":"2026-03-13","count":1},{"date":"2026-03-14","count":0}],[{"date":"2026-03-15","count":0},{"date":"2026-03-16","count":0},{"date":"2026-03-17","count":0},{"date":"2026-03-18","count":1},{"date":"2026-03-19","count":0},{"date":"2026-03-20","count":0},{"date":"2026-03-21","count":0}],[{"date":"2026-03-22","count":0},{"date":"2026-03-23","count":0},{"date":"2026-03-24","count":0},{"date":"2026-03-25","count":0},{"date":"2026-03-26","count":0},{"date":"2026-03-27","count":0},{"date":"2026-03-28","count":0}],[{"date":"2026-03-29","count":0},{"date":"2026-03-30","count":0},{"date":"2026-03-31","count":2},{"date":"2026-04-01","count":0},{"date":"2026-04-02","count":0},{"date":"2026-04-03","count":0},{"date":"2026-04-04","count":0}],[{"date":"2026-04-05","count":0},{"date":"2026-04-06","count":1},{"date":"2026-04-07","count":2},{"date":"2026-04-08","count":0},{"date":"2026-04-09","count":0},{"date":"2026-04-10","count":0},{"date":"2026-04-11","count":0}],[{"date":"2026-04-12","count":0},{"date":"2026-04-13","count":0},{"date":"2026-04-14","count":0},{"date":"2026-04-15","count":3},{"date":"2026-04-16","count":1},{"date":"2026-04-17","count":2},{"date":"2026-04-18","count":0}],[{"date":"2026-04-19","count":0},{"date":"2026-04-20","count":12},{"date":"2026-04-21","count":0},{"date":"2026-04-22","count":0},{"date":"2026-04-23","count":0},{"date":"2026-04-24","count":1},{"date":"2026-04-25","count":0}],[{"date":"2026-04-26","count":0},{"date":"2026-04-27","count":1},{"date":"2026-04-28","count":0},{"date":"2026-04-29","count":0},{"date":"2026-04-30","count":1},{"date":"2026-05-01","count":0},{"date":"2026-05-02","count":0}],[{"date":"2026-05-03","count":0},{"date":"2026-05-04","count":0},{"date":"2026-05-05","count":0},{"date":"2026-05-06","count":0},{"date":"2026-05-07","count":0},{"date":"2026-05-08","count":0},{"date":"2026-05-09","count":0}],[{"date":"2026-05-10","count":0},{"date":"2026-05-11","count":0},{"date":"2026-05-12","count":0},{"date":"2026-05-13","count":0},{"date":"2026-05-14","count":0},{"date":"2026-05-15","count":0},{"date":"2026-05-16","count":0}],[{"date":"2026-05-17","count":0},{"date":"2026-05-18","count":0},{"date":"2026-05-19","count":0},{"date":"2026-05-20","count":0},{"date":"2026-05-21","count":0},{"date":"2026-05-22","count":0},{"date":"2026-05-23","count":0}],[{"date":"2026-05-24","count":0},{"date":"2026-05-25","count":0},{"date":"2026-05-26","count":0},{"date":"2026-05-27","count":0},{"date":"2026-05-28","count":0},{"date":"2026-05-29","count":0},{"date":"2026-05-30","count":0}],[{"date":"2026-05-31","count":0},{"date":"2026-06-01","count":1},{"date":"2026-06-02","count":0},{"date":"2026-06-03","count":0},{"date":"2026-06-04","count":0},{"date":"2026-06-05","count":0},{"date":"2026-06-06","count":0}],[{"date":"2026-06-07","count":1},{"date":"2026-06-08","count":1},{"date":"2026-06-09","count":0},{"date":"2026-06-10","count":0},{"date":"2026-06-11","count":0},{"date":"2026-06-12","count":0},{"date":"2026-06-13","count":0}],[{"date":"2026-06-14","count":0},{"date":"2026-06-15","count":1},{"date":"2026-06-16","count":1},{"date":"2026-06-17","count":1},{"date":"2026-06-18","count":0},{"date":"2026-06-19","count":0},{"date":"2026-06-20","count":0}],[{"date":"2026-06-21","count":0},{"date":"2026-06-22","count":2},{"date":"2026-06-23","count":0},{"date":"2026-06-24","count":0},{"date":"2026-06-25","count":0},{"date":"2026-06-26","count":1},{"date":"2026-06-27","count":2}],[{"date":"2026-06-28","count":0},{"date":"2026-06-29","count":1},{"date":"2026-06-30","count":0},{"date":"2026-07-01","count":0},{"date":"2026-07-02","count":0},{"date":"2026-07-03","count":0},{"date":"2026-07-04","count":2}],[{"date":"2026-07-05","count":0},{"date":"2026-07-06","count":0},{"date":"2026-07-07","count":1},{"date":"2026-07-08","count":0},{"date":"2026-07-09","count":0},{"date":"2026-07-10","count":0},{"date":"2026-07-11","count":0}],[{"date":"2026-07-12","count":0},{"date":"2026-07-13","count":0},{"date":"2026-07-14","count":1},{"date":"2026-07-15","count":0},{"date":"2026-07-16","count":0},{"date":"2026-07-17","count":0},{"date":"2026-07-18","count":0}],[{"date":"2026-07-19","count":0},{"date":"2026-07-20","count":0},{"date":"2026-07-21","count":0},{"date":"2026-07-22","count":0},{"date":"2026-07-23","count":0},{"date":"2026-07-24","count":0},{"date":"2026-07-25","count":0}],[{"date":"2026-07-26","count":0},{"date":"2026-07-27","count":1},{"date":"2026-07-28","count":1},{"date":"2026-07-29","count":0},{"date":"2026-07-30","count":0},{"date":"2026-07-31","count":6},{"date":"2026-08-01","count":10}],[{"date":"2026-08-02","count":1},{"date":"2026-08-03","count":3},{"date":"2026-08-04","count":1},{"date":"2026-08-05","count":0},{"date":"2026-08-06","count":0},{"date":"2026-08-07","count":2},{"date":"2026-08-08","count":0}],[{"date":"2026-08-09","count":0},{"date":"2026-08-10","count":0},{"date":"2026-08-11","count":0},{"date":"2026-08-12","count":0},{"date":"2026-08-13","count":2},{"date":"2026-08-14","count":0},{"date":"2026-08-15","count":0}],[{"date":"2026-08-16","count":0},{"date":"2026-08-17","count":0},{"date":"2026-08-18","count":0},{"date":"2026-08-19","count":0},{"date":"2026-08-20","count":0},{"date":"2026-08-21","count":0},{"date":"2026-08-22","count":0}],[{"date":"2026-08-23","count":0},{"date":"2026-08-24","count":0},{"date":"2026-08-25","count":0},{"date":"2026-08-26","count":0},{"date":"2026-08-27","count":0},{"date":"2026-08-28","count":0},{"date":"2026-08-29","count":0}],[{"date":"2026-08-30","count":0},{"date":"2026-08-31","count":2},{"date":"2026-09-01","count":0},{"date":"2026-09-02","count":0},{"date":"2026-09-03","count":0},{"date":"2026-09-04","count":0},{"date":"2026-09-05","count":0}],[{"date":"2026-09-06","count":0},{"date":"2026-09-07","count":2},{"date":"2026-09-08","count":4},{"date":"2026-09-09","count":4},{"date":"2026-09-10","count":2},{"date":"2026-09-11","count":4},{"date":"2026-09-12","count":8}],[{"date":"2026-09-13","count":14},{"date":"2026-09-14","count":4},{"date":"2026-09-15","count":14},{"date":"2026-09-16","count":10},{"date":"2026-09-17","count":16},{"date":"2026-09-18","count":12},{"date":"2026-09-19","count":2}],[{"date":"2026-09-20","count":1},{"date":"2026-09-21","count":2},{"date":"2026-09-22","count":2},{"date":"2026-09-23","count":10},{"date":"2026-09-24","count":8},{"date":"2026-09-25","count":0},{"date":"2026-09-26","count":0}],[{"date":"2026-09-27","count":0},{"date":"2026-09-28","count":0},{"date":"2026-09-29","count":0},{"date":"2026-09-30","count":0},{"date":"2026-10-01","count":0},{"date":"2026-10-02","count":0},{"date":"2026-10-03","count":4}],[{"date":"2026-10-04","count":0},{"date":"2026-10-05","count":9},{"date":"2026-10-06","count":4},{"date":"2026-10-07","count":0},{"date":"2026-10-08","count":1},{"date":"2026-10-09","count":5},{"date":"2026-10-10","count":2}],[{"date":"2026-10-11","count":0},{"date":"2026-10-12","count":0},{"date":"2026-10-13","count":1},{"date":"2026-10-14","count":0},{"date":"2026-10-15","count":0},{"date":"2026-10-16","count":0},{"date":"2026-10-17","count":0}],[{"date":"2026-10-18","count":18},{"date":"2026-10-19","count":0},{"date":"2026-10-20","count":0},{"date":"2026-10-21","count":0},{"date":"2026-10-22","count":7},{"date":"2026-10-23","count":7},{"date":"2026-10-24","count":3}],[{"date":"2026-10-25","count":3},{"date":"2026-10-26","count":15},{"date":"2026-10-27","count":19},{"date":"2026-10-28","count":12},{"date":"2026-10-29","count":8},{"date":"2026-10-30","count":9},{"date":"2026-10-31","count":7}],[{"date":"2026-11-01","count":0},{"date":"2026-11-02","count":2},{"date":"2026-11-03","count":12},{"date":"2026-11-04","count":24},{"date":"2026-11-05","count":12},{"date":"2026-11-06","count":4},{"date":"2026-11-07","count":45}],[{"date":"2026-11-08","count":17},{"date":"2026-11-09","count":17},{"date":"2026-11-10","count":2},{"date":"2026-11-11","count":6},{"date":"2026-11-12","count":7},{"date":"2026-11-13","count":3},{"date":"2026-11-14","count":0}],[{"date":"2026-11-15","count":0},{"date":"2026-11-16","count":8},{"date":"2026-11-17","count":10},{"date":"2026-11-18","count":0},{"date":"2026-11-19","count":2},{"date":"2026-11-20","count":15},{"date":"2026-11-21","count":22}],[{"date":"2026-11-22","count":0},{"date":"2026-11-23","count":0},{"date":"2026-11-24","count":0},{"date":"2026-11-25","count":0},{"date":"2026-11-26","count":0},{"date":"2026-11-27","count":2},{"date":"2026-11-28","count":0}],[{"date":"2026-11-29","count":0},{"date":"2026-11-30","count":0},{"date":"2026-12-01","count":0},{"date":"2026-12-02","count":0},{"date":"2026-12-03","count":0},{"date":"2026-12-04","count":0},{"date":"2026-12-05","count":1}],[{"date":"2026-12-06","count":0},{"date":"2026-12-07","count":0},{"date":"2026-12-08","count":6},{"date":"2026-12-09","count":0},{"date":"2026-12-10","count":0},{"date":"2026-12-11","count":14},{"date":"2026-12-12","count":14}],[{"date":"2026-12-13","count":7},{"date":"2026-12-14","count":17},{"date":"2026-12-15","count":48}]]},"activity":[{"id":"23581916066","icon":"fas fa-code-pull-request","text":"Merged a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T18:36:14Z"},{"id":"23581853366","icon":"fas fa-code-pull-request","text":"Opened a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T18:35:44Z"},{"id":"23571095526","icon":"fas fa-code-pull-request","text":"Merged a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T17:05:23Z"},{"id":"23571056310","icon":"fas fa-code-pull-request","text":"Opened a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T17:05:08Z"},{"id":"23570623595","icon":"fas fa-code-pull-request","text":"Merged a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T17:01:30Z"},{"id":"23570592857","icon":"fas fa-code-pull-request","text":"Opened a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T17:01:16Z"},{"id":"23569081381","icon":"fas fa-code-pull-request","text":"Merged a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T16:49:03Z"},{"id":"23569023656","icon":"fas fa-code-pull-request","text":"Opened a pull request in","repo":"Youssef-Errachid/portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T16:48:36Z"}],"lastPush":{"repo":"portfolio-website","url":"https://github.com/Youssef-Errachid/portfolio-website","at":"2026-12-15T18:36:14Z"},"projectDetails":{"youssef-errachid/intelligent-document-audio-search--system":{"languages":[{"name":"JavaScript","color":"#f1e05a","percent":60.37},{"name":"Python","color":"#3572A5","percent":37.99},{"name":"CSS","color":"#663399","percent":0.84},{"name":"HTML","color":"#e34c26","percent":0.41},{"name":"Shell","color":"#89e051","percent":0.39}],"lastCommit":{"message":"Merge pull request #58 from Youssef-Errachid/full-authentication","date":"2026-11-27T23:33:58Z","sha":"b86adbf","url":"https://github.com/Youssef-Errachid/intelligent-document-audio-search--system/commit/b86adbf9651aacdd4b863b509134b126cda04f12"},"readmeHtml":"<div id=\"readme\" class=\"md\" data-path=\"README.md\"><article class=\"markdown-body entry-content container-lg\"><div class=\"markdown-heading\" dir=\"auto\"><h1 class=\"heading-element\" dir=\"auto\">Intelligent Document &amp; Audio Search</h1><a id=\"user-content-intelligent-document--audio-search\" class=\"anchor\" aria-label=\"Permalink: Intelligent Document &amp; Audio Search\" href=\"#intelligent-document--audio-search\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">An intelligent document and audio search system. It extracts text from documents, transcribes audio, indexes everything in Solr (keywords + embeddings), and lets users search by keywords, by meaning, or both (hybrid) and get results with their source (file, and timestamp for audio). RAG answers with an LLM are the next stage.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Architecture</h2><a id=\"user-content-architecture\" class=\"anchor\" aria-label=\"Permalink: Architecture\" href=\"#architecture\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">The system is built in three stages, and the backend code is organized by these stages:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Goal</th>\n<th>Backend package</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1. Extraction</td>\n<td>Turn files into clean text + metadata, detect duplicates, store in MongoDB</td>\n<td><code>app/extraction/</code></td>\n<td>Implemented</td>\n</tr>\n<tr>\n<td>2. Indexation</td>\n<td>Chunking, embeddings (Ollama) and a Solr index (BM25 + dense vectors)</td>\n<td><code>app/indexation/</code></td>\n<td>Implemented</td>\n</tr>\n<tr>\n<td>3. Retrieval</td>\n<td>Keyword / semantic / hybrid search, then RAG answers</td>\n<td><code>app/routers/search.py</code> (<code>app/retrieval/</code> is empty)</td>\n<td>Search implemented, RAG planned</td>\n</tr>\n</tbody>\n</table>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Data flow</h3><a id=\"user-content-data-flow\" class=\"anchor\" aria-label=\"Permalink: Data flow\" href=\"#data-flow\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"snippet-clipboard-content notranslate position-relative overflow-auto\" data-snippet-clipboard-copy-content=\"Upload (PDF/DOCX/TXT/CSV/XML or audio)\n   -&gt; Extraction (Tika or ffmpeg + faster-whisper)\n   -&gt; MongoDB (status &quot;extrait&quot;)\n   -&gt; Chunking -&gt; Embeddings (Ollama) -&gt; Solr (status &quot;indexe&quot;)\n   -&gt; GET /api/search  (keyword | semantic | hybrid)\"><pre lang=\"text\" class=\"notranslate\"><code>Upload (PDF/DOCX/TXT/CSV/XML or audio)\n   -&gt; Extraction (Tika or ffmpeg + faster-whisper)\n   -&gt; MongoDB (status \"extrait\")\n   -&gt; Chunking -&gt; Embeddings (Ollama) -&gt; Solr (status \"indexe\")\n   -&gt; GET /api/search  (keyword | semantic | hybrid)\n</code></pre></div>\n<p dir=\"auto\">Indexing runs right after each upload. If it fails (for example Ollama is down), the upload still succeeds and the document keeps the status <code>extrait</code>; run <code>scripts.index_all</code> later to index it.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Project Structure</h2><a id=\"user-content-project-structure\" class=\"anchor\" aria-label=\"Permalink: Project Structure\" href=\"#project-structure\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"snippet-clipboard-content notranslate position-relative overflow-auto\" data-snippet-clipboard-copy-content=\"intelligent-document-audio-search--system-/\n├── backend/\n│   ├── app/\n│   │   ├── main.py              # FastAPI app, lifespan (MongoDB ping + Solr schema), routers\n│   │   ├── config.py            # Settings loaded from .env (pydantic-settings)\n│   │   ├── database.py          # MongoDB client\n│   │   ├── schemas.py           # Pydantic request/response models\n│   │   ├── extraction/          # STAGE 1\n│   │   │   ├── hash_service.py  # SHA-256 of bytes and of normalized text\n│   │   │   ├── documents/\n│   │   │   │   └── tika_service.py   # Apache Tika client\n│   │   │   └── audio/\n│   │   │       ├── fingerprint.py    # Decoded-audio hash (ffmpeg)\n│   │   │       ├── loader.py         # Audio file validation\n│   │   │       ├── transcriber.py    # faster-whisper transcription\n│   │   │       └── pipeline.py       # (empty for now)\n│   │   ├── indexation/          # STAGE 2\n│   │   │   ├── chunker.py            # Text and audio-segment chunking\n│   │   │   ├── embedding_service.py  # Ollama /api/embed client\n│   │   │   ├── solr_service.py       # Solr schema, update and search calls\n│   │   │   └── indexer.py            # MongoDB document -&gt; Solr chunks\n│   │   ├── retrieval/           # STAGE 3 (empty, planned for RAG)\n│   │   └── routers/             # HTTP layer: health, search, documents, audio\n│   ├── scripts/\n│   │   ├── seed.py              # Inserts sample documents\n│   │   ├── setup_solr.py        # Creates / checks the Solr schema\n│   │   └── index_all.py         # Rebuilds the whole Solr index from MongoDB\n│   ├── models/                  # Local Whisper model (not committed)\n│   └── requirements.txt\n├── frontend/                    # React 19 + Vite + Tailwind CSS 4\n├── docs/                        # Project documentation and architecture\n└── tests/                       # Automated tests\"><pre lang=\"text\" class=\"notranslate\"><code>intelligent-document-audio-search--system-/\n├── backend/\n│   ├── app/\n│   │   ├── main.py              # FastAPI app, lifespan (MongoDB ping + Solr schema), routers\n│   │   ├── config.py            # Settings loaded from .env (pydantic-settings)\n│   │   ├── database.py          # MongoDB client\n│   │   ├── schemas.py           # Pydantic request/response models\n│   │   ├── extraction/          # STAGE 1\n│   │   │   ├── hash_service.py  # SHA-256 of bytes and of normalized text\n│   │   │   ├── documents/\n│   │   │   │   └── tika_service.py   # Apache Tika client\n│   │   │   └── audio/\n│   │   │       ├── fingerprint.py    # Decoded-audio hash (ffmpeg)\n│   │   │       ├── loader.py         # Audio file validation\n│   │   │       ├── transcriber.py    # faster-whisper transcription\n│   │   │       └── pipeline.py       # (empty for now)\n│   │   ├── indexation/          # STAGE 2\n│   │   │   ├── chunker.py            # Text and audio-segment chunking\n│   │   │   ├── embedding_service.py  # Ollama /api/embed client\n│   │   │   ├── solr_service.py       # Solr schema, update and search calls\n│   │   │   └── indexer.py            # MongoDB document -&gt; Solr chunks\n│   │   ├── retrieval/           # STAGE 3 (empty, planned for RAG)\n│   │   └── routers/             # HTTP layer: health, search, documents, audio\n│   ├── scripts/\n│   │   ├── seed.py              # Inserts sample documents\n│   │   ├── setup_solr.py        # Creates / checks the Solr schema\n│   │   └── index_all.py         # Rebuilds the whole Solr index from MongoDB\n│   ├── models/                  # Local Whisper model (not committed)\n│   └── requirements.txt\n├── frontend/                    # React 19 + Vite + Tailwind CSS 4\n├── docs/                        # Project documentation and architecture\n└── tests/                       # Automated tests\n</code></pre></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Tech Stack</h2><a id=\"user-content-tech-stack\" class=\"anchor\" aria-label=\"Permalink: Tech Stack\" href=\"#tech-stack\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li><strong>Backend:</strong> Python 3.12, FastAPI, Uvicorn, PyMongo (async), Pydantic Settings, httpx</li>\n<li><strong>Frontend:</strong> React 19, Vite, Tailwind CSS 4 (via <code>@tailwindcss/vite</code>), React Router, Axios, Motion, lucide-react</li>\n<li><strong>Database:</strong> MongoDB 8</li>\n<li><strong>Document text extraction:</strong> Apache Tika Server (with OCR through the <code>latest-full</code> image)</li>\n<li><strong>Audio:</strong> ffmpeg (decoding for hashing), faster-whisper (CTranslate2, CPU, <code>int8</code>), PyAV</li>\n<li><strong>Search index:</strong> Apache Solr (BM25 on text + <code>DenseVectorField</code> for KNN)</li>\n<li><strong>Embeddings:</strong> Ollama with <code>granite-embedding:278m</code> (768 dimensions)</li>\n<li><strong>Planned:</strong> LLM served by Ollama for RAG answers, LangChain/LlamaIndex (optional)</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Prerequisites</h2><a id=\"user-content-prerequisites\" class=\"anchor\" aria-label=\"Permalink: Prerequisites\" href=\"#prerequisites\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Git</li>\n<li>Python 3.12 with <code>python3-venv</code></li>\n<li>Node.js and npm</li>\n<li>Docker (to run MongoDB, Apache Tika and Solr)</li>\n<li>Ollama (to compute embeddings)</li>\n<li>ffmpeg (used to compute the decoded-audio hash):</li>\n</ul>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"sudo apt install ffmpeg\"><pre>sudo apt install ffmpeg</pre></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Run Locally</h2><a id=\"user-content-run-locally\" class=\"anchor\" aria-label=\"Permalink: Run Locally\" href=\"#run-locally\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">1. MongoDB (Docker)</h3><a id=\"user-content-1-mongodb-docker\" class=\"anchor\" aria-label=\"Permalink: 1. MongoDB (Docker)\" href=\"#1-mongodb-docker\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"docker run -d --name mongo-dev --restart unless-stopped \\\n  -p 127.0.0.1:27017:27017 \\\n  -v mongo_data:/data/db \\\n  mongo:8.0\"><pre>docker run -d --name mongo-dev --restart unless-stopped \\\n  -p 127.0.0.1:27017:27017 \\\n  -v mongo_data:/data/db \\\n  mongo:8.0</pre></div>\n<p dir=\"auto\">On Linux kernel 6.19 or newer, MongoDB 8.x may fail to start due to MongoDB issue SERVER-121912. An unofficial workaround is to add <code>-e GLIBC_TUNABLES=glibc.pthread.rseq=1</code> to the command above. Check your kernel with <code>uname -r</code>.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">2. Apache Tika (Docker)</h3><a id=\"user-content-2-apache-tika-docker\" class=\"anchor\" aria-label=\"Permalink: 2. Apache Tika (Docker)\" href=\"#2-apache-tika-docker\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Apache Tika Server converts uploaded documents (PDF, DOCX, CSV, XML, etc.) to text. It runs as a separate REST service on port 9998.</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"docker run -d --name tika --restart unless-stopped \\\n  -p 127.0.0.1:9998:9998 \\\n  apache/tika:latest-full\"><pre>docker run -d --name tika --restart unless-stopped \\\n  -p 127.0.0.1:9998:9998 \\\n  apache/tika:latest-full</pre></div>\n<p dir=\"auto\">The <code>latest-full</code> image includes OCR support through Tesseract for scanned documents. The first run downloads the image, so it can take a few minutes.</p>\n<p dir=\"auto\">Check that it works:</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"curl http://localhost:9998/tika\"><pre>curl http://localhost:9998/tika</pre></div>\n<p dir=\"auto\">It should answer with a message indicating that Tika Server is running and expects a PUT request. If you get <code>Connection reset by peer</code>, wait a few seconds and retry (<code>docker logs tika --tail 5</code>).</p>\n<p dir=\"auto\">Audio files are not handled by Tika. They are transcribed separately with faster-whisper.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">3. Solr</h3><a id=\"user-content-3-solr\" class=\"anchor\" aria-label=\"Permalink: 3. Solr\" href=\"#3-solr\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">The backend expects a Solr <strong>core named <code>documents</code></strong> at <code>http://localhost:8983/solr/documents</code> (configurable with <code>SOLR_URL</code>). The core must support <code>DenseVectorField</code> (Solr 9.0 or newer).</p>\n<p dir=\"auto\">Example with a single Docker command (adapt the image tag to the Solr version you use):</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"docker run -d --name solr --restart unless-stopped \\\n  -p 127.0.0.1:8983:8983 \\\n  -v solr_data:/var/solr \\\n  solr:9 solr-precreate documents\"><pre>docker run -d --name solr --restart unless-stopped \\\n  -p 127.0.0.1:8983:8983 \\\n  -v solr_data:/var/solr \\\n  solr:9 solr-precreate documents</pre></div>\n<p dir=\"auto\">You do not have to write the schema by hand. The backend creates the missing field types and fields when it starts, and you can also run it manually (it is safe to run many times):</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"cd backend\npython -m scripts.setup_solr\"><pre><span class=\"pl-c1\">cd</span> backend\npython -m scripts.setup_solr</pre></div>\n<p dir=\"auto\">The schema created for the <code>documents</code> core:</p>\n<table>\n<thead>\n<tr>\n<th>Field</th>\n<th>Type</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>doc_id</code></td>\n<td>string</td>\n<td>MongoDB <code>_id</code> of the parent document</td>\n</tr>\n<tr>\n<td><code>source_path</code></td>\n<td>string</td>\n<td>Original file name</td>\n</tr>\n<tr>\n<td><code>doc_type</code></td>\n<td>string</td>\n<td><code>pdf</code>, <code>docx</code>, <code>txt</code>, <code>csv</code>, <code>xml</code>, <code>audio</code></td>\n</tr>\n<tr>\n<td><code>language</code></td>\n<td>string</td>\n<td>Detected language (audio)</td>\n</tr>\n<tr>\n<td><code>chunk_index</code></td>\n<td>pint</td>\n<td>Position of the chunk in the document</td>\n</tr>\n<tr>\n<td><code>start_time</code>, <code>end_time</code></td>\n<td>pfloat</td>\n<td>Audio chunks only, in seconds</td>\n</tr>\n<tr>\n<td><code>content</code></td>\n<td><code>text_fr_en</code></td>\n<td>Custom type: lowercase, French and English stop words, elision, accent folding</td>\n</tr>\n<tr>\n<td><code>vector</code></td>\n<td><code>knn_vector_768</code></td>\n<td>Dense vector, cosine similarity, indexed but not stored</td>\n</tr>\n</tbody>\n</table>\n<p dir=\"auto\">The vector dimension comes from <code>EMBEDDING_DIMENSION</code> and must match the embedding model.</p>\n<p dir=\"auto\">If the setup script reports a <strong>mismatched field</strong> (a field already exists with another type), Solr cannot change it safely. Rebuild the Solr core (and only Solr, the Ollama models are kept), run <code>setup_solr</code> again, then <code>scripts.index_all</code>. The backend refuses to start while a mismatch exists.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">4. Ollama (embeddings)</h3><a id=\"user-content-4-ollama-embeddings\" class=\"anchor\" aria-label=\"Permalink: 4. Ollama (embeddings)\" href=\"#4-ollama-embeddings\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"ollama pull granite-embedding:278m\"><pre>ollama pull granite-embedding:278m</pre></div>\n<p dir=\"auto\">Ollama listens on <code>http://localhost:11434</code> by default (<code>OLLAMA_URL</code>). If you change <code>EMBEDDING_MODEL</code>, set <code>EMBEDDING_DIMENSION</code> to the dimension of the new model, rebuild the Solr core, and re-index.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">5. Backend</h3><a id=\"user-content-5-backend\" class=\"anchor\" aria-label=\"Permalink: 5. Backend\" href=\"#5-backend\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Run the following commands from the project root:</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"cd backend\npython3 -m venv venv\nsource venv/bin/activate\npip install -r requirements.txt\ncp .env.example .env\npython -m scripts.seed\npython -m scripts.index_all\nuvicorn app.main:app --reload --port 8000\"><pre><span class=\"pl-c1\">cd</span> backend\npython3 -m venv venv\n<span class=\"pl-c1\">source</span> venv/bin/activate\npip install -r requirements.txt\ncp .env.example .env\npython -m scripts.seed\npython -m scripts.index_all\nuvicorn app.main:app --reload --port 8000</pre></div>\n<ul dir=\"auto\">\n<li><code>python -m scripts.seed</code> inserts three sample documents (PDF, DOCX, and audio) into MongoDB. It can be run multiple times without creating duplicates.</li>\n<li><code>python -m scripts.index_all</code> rebuilds the whole Solr index from MongoDB (chunks + embeddings). Use it after the seed, after changing the chunking or the embedding model, or to index documents whose upload-time indexing failed.</li>\n<li>On startup the backend pings MongoDB and checks/creates the Solr schema. If Solr is unreachable, the app does not start.</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h4 class=\"heading-element\" dir=\"auto\">Backend environment variables</h4><a id=\"user-content-backend-environment-variables\" class=\"anchor\" aria-label=\"Permalink: Backend environment variables\" href=\"#backend-environment-variables\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Configure these variables in <code>backend/.env</code>. This file must not be committed to Git.</p>\n<table>\n<thead>\n<tr>\n<th>Variable</th>\n<th>Example</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>MONGODB_URL</code></td>\n<td><code>mongodb://localhost:27017</code></td>\n<td>Required</td>\n</tr>\n<tr>\n<td><code>DATABASE_NAME</code></td>\n<td><code>intelligent_search</code></td>\n<td>Required</td>\n</tr>\n<tr>\n<td><code>TIKA_URL</code></td>\n<td><code>http://localhost:9998</code></td>\n<td>Default: <code>http://localhost:9998</code></td>\n</tr>\n<tr>\n<td><code>WHISPER_MODEL_PATH</code></td>\n<td><code>models/whisper-base</code></td>\n<td>Default: <code>models/whisper-base</code> (path relative to <code>backend/</code>)</td>\n</tr>\n<tr>\n<td><code>SOLR_URL</code></td>\n<td><code>http://localhost:8983/solr/documents</code></td>\n<td>Default: same value</td>\n</tr>\n<tr>\n<td><code>OLLAMA_URL</code></td>\n<td><code>http://localhost:11434</code></td>\n<td>Default: same value</td>\n</tr>\n<tr>\n<td><code>EMBEDDING_MODEL</code></td>\n<td><code>granite-embedding:278m</code></td>\n<td>Default: same value</td>\n</tr>\n<tr>\n<td><code>EMBEDDING_DIMENSION</code></td>\n<td><code>768</code></td>\n<td>Default: <code>768</code>; must match the model</td>\n</tr>\n</tbody>\n</table>\n<p dir=\"auto\">The API is available at <code>http://localhost:8000</code>, with interactive documentation at <code>http://localhost:8000/docs</code>.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">6. Audio Transcription Setup</h3><a id=\"user-content-6-audio-transcription-setup\" class=\"anchor\" aria-label=\"Permalink: 6. Audio Transcription Setup\" href=\"#6-audio-transcription-setup\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">The transcriber (<code>backend/app/extraction/audio/transcriber.py</code>) uses faster-whisper and is loaded with <code>local_files_only=True</code>, so the model must be available locally before the first audio upload. The <code>models/</code> folder is ignored by Git.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h4 class=\"heading-element\" dir=\"auto\">Download the Whisper <code>base</code> model</h4><a id=\"user-content-download-the-whisper-base-model\" class=\"anchor\" aria-label=\"Permalink: Download the Whisper base model\" href=\"#download-the-whisper-base-model\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">From <code>backend/</code>, with the virtual environment active:</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"hf download Systran/faster-whisper-base --local-dir models/whisper-base\"><pre>hf download Systran/faster-whisper-base --local-dir models/whisper-base</pre></div>\n<p dir=\"auto\">If <code>hf</code> is not available, install it with <code>pip install -U huggingface_hub</code>. The folder should contain <code>model.bin</code>, <code>config.json</code>, <code>tokenizer.json</code>, and <code>vocabulary.txt</code>.</p>\n<p dir=\"auto\">The default <code>WHISPER_MODEL_PATH</code> is <code>models/whisper-base</code>, so no extra configuration is needed after this download. The path is relative to <code>backend/</code>: start <code>uvicorn</code> from that folder.</p>\n<p dir=\"auto\">A Hugging Face login (<code>hf auth login</code>) is not required for this public model. If you ever use a restricted model:</p>\n<ul dir=\"auto\">\n<li>A Hugging Face token authenticates access to Hugging Face resources; it does not perform transcription.</li>\n<li>Never put tokens in frontend code, commit them to Git, or share them in logs or screenshots.</li>\n<li>If a token has been exposed, revoke it and create a replacement.</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h4 class=\"heading-element\" dir=\"auto\">Current transcription configuration</h4><a id=\"user-content-current-transcription-configuration\" class=\"anchor\" aria-label=\"Permalink: Current transcription configuration\" href=\"#current-transcription-configuration\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Model: Whisper <code>base</code>, loaded once and cached (<code>lru_cache</code>)</li>\n<li>Device: CPU, <code>compute_type=\"int8\"</code>, <code>cpu_threads=4</code></li>\n<li>Decoding: <code>beam_size=1</code></li>\n<li>VAD (skip silence): <strong>optional, chosen per upload</strong> (<code>vad</code> form field, off by default, also available as a checkbox on the upload page)</li>\n<li>Output: full text, detected language, and timestamped segments (<code>start</code>, <code>end</code>, <code>text</code>)</li>\n</ul>\n<p dir=\"auto\">The source of truth is always the code in <code>transcriber.py</code>.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h4 class=\"heading-element\" dir=\"auto\">Dependencies note</h4><a id=\"user-content-dependencies-note\" class=\"anchor\" aria-label=\"Permalink: Dependencies note\" href=\"#dependencies-note\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\"><code>requirements.txt</code> pins versions that work together (for example <code>faster-whisper==1.2.1</code> and <code>av==16.1.0</code>). Do not upgrade <code>av</code> on its own: a newer PyAV (for example <code>19.0.2</code>) was found to be incompatible with the installed faster-whisper version.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">7. Frontend</h3><a id=\"user-content-7-frontend\" class=\"anchor\" aria-label=\"Permalink: 7. Frontend\" href=\"#7-frontend\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"cd frontend\nnpm install\nnpm run dev\"><pre><span class=\"pl-c1\">cd</span> frontend\nnpm install\nnpm run dev</pre></div>\n<p dir=\"auto\">The frontend runs at <code>http://localhost:5173</code>. Vite proxies <code>/api</code> requests to the backend on port 8000.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Extraction Pipeline</h2><a id=\"user-content-extraction-pipeline\" class=\"anchor\" aria-label=\"Permalink: Extraction Pipeline\" href=\"#extraction-pipeline\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Documents: <code>POST /api/documents</code></h3><a id=\"user-content-documents-post-apidocuments\" class=\"anchor\" aria-label=\"Permalink: Documents: POST /api/documents\" href=\"#documents-post-apidocuments\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Accepted formats: <code>pdf</code>, <code>docx</code>, <code>txt</code>, <code>csv</code>, <code>xml</code></li>\n<li>Maximum size: <strong>50 MB</strong></li>\n<li>Flow: validate extension and size, compute the file SHA-256, send the bytes to Tika, compute the normalized-text SHA-256, store the result in MongoDB, then index it in Solr</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Audio: <code>POST /api/audio/upload</code></h3><a id=\"user-content-audio-post-apiaudioupload\" class=\"anchor\" aria-label=\"Permalink: Audio: POST /api/audio/upload\" href=\"#audio-post-apiaudioupload\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Accepted extensions: <code>.wav</code>, <code>.mp3</code>, <code>.m4a</code>, <code>.flac</code>, <code>.ogg</code>, <code>.aac</code>, <code>.wma</code>, <code>.mp4</code>, <code>.mpeg</code>, <code>.mpga</code>, <code>.opus</code>, <code>.webm</code></li>\n<li>Maximum size: <strong>50 MB</strong></li>\n<li>Optional form field: <code>vad</code> (boolean, default <code>false</code>)</li>\n<li>Flow: validate, compute the file SHA-256, decode to 16 kHz mono PCM with ffmpeg and hash it, transcribe with faster-whisper, store text and timestamped segments in MongoDB, then index it in Solr</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Duplicate detection (\"déjà vu\")</h3><a id=\"user-content-duplicate-detection-déjà-vu\" class=\"anchor\" aria-label=\"Permalink: Duplicate detection (&quot;déjà vu&quot;)\" href=\"#duplicate-detection-déjà-vu\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<table>\n<thead>\n<tr>\n<th>Type</th>\n<th>Checks (in order)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Document</td>\n<td>file SHA-256, then normalized-text SHA-256</td>\n</tr>\n<tr>\n<td>Audio</td>\n<td>file SHA-256, then decoded-audio SHA-256</td>\n</tr>\n</tbody>\n</table>\n<p dir=\"auto\">When a duplicate is found, the API answers <code>200</code> with <code>\"duplicate\": true</code> and the existing document instead of creating a new one (new documents answer <code>201</code>).</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Stored document schema (MongoDB, collection <code>documents</code>)</h3><a id=\"user-content-stored-document-schema-mongodb-collection-documents\" class=\"anchor\" aria-label=\"Permalink: Stored document schema (MongoDB, collection documents)\" href=\"#stored-document-schema-mongodb-collection-documents\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<table>\n<thead>\n<tr>\n<th>Field</th>\n<th>Description</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>source_path</code></td>\n<td>Original file name</td>\n</tr>\n<tr>\n<td><code>type</code></td>\n<td><code>pdf</code>, <code>docx</code>, <code>txt</code>, <code>csv</code>, <code>xml</code>, or <code>audio</code></td>\n</tr>\n<tr>\n<td><code>hash</code></td>\n<td><code>file</code>, <code>text</code>, and <code>audio</code> (audio only)</td>\n</tr>\n<tr>\n<td><code>text</code></td>\n<td>Extracted or transcribed text</td>\n</tr>\n<tr>\n<td><code>language</code></td>\n<td>Detected language (audio) or <code>null</code></td>\n</tr>\n<tr>\n<td><code>metadata</code></td>\n<td>Size, MIME type, pages, origin, <code>vad</code> (audio), etc.</td>\n</tr>\n<tr>\n<td><code>segments</code></td>\n<td><code>[{start, end, text}]</code> for audio, empty for documents</td>\n</tr>\n<tr>\n<td><code>status</code></td>\n<td><code>extrait</code> (text extracted) or <code>indexe</code> (indexed in Solr)</td>\n</tr>\n<tr>\n<td><code>indexed_at</code></td>\n<td>UTC date of the last indexing</td>\n</tr>\n<tr>\n<td><code>created_at</code></td>\n<td>UTC creation date</td>\n</tr>\n</tbody>\n</table>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Indexation Pipeline</h2><a id=\"user-content-indexation-pipeline\" class=\"anchor\" aria-label=\"Permalink: Indexation Pipeline\" href=\"#indexation-pipeline\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Chunking (<code>chunker.py</code>)</h3><a id=\"user-content-chunking-chunkerpy\" class=\"anchor\" aria-label=\"Permalink: Chunking (chunker.py)\" href=\"#chunking-chunkerpy\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Search works on <strong>chunks</strong>, not on whole documents (maximum 800 characters each).</p>\n<ul dir=\"auto\">\n<li><strong>Documents:</strong> split by paragraphs, then by words when a paragraph is longer than the limit; small paragraphs are packed together.</li>\n<li><strong>Audio:</strong> consecutive Whisper segments are grouped, and each chunk keeps its <code>start_time</code> and <code>end_time</code>, so a result can point to the exact moment in the recording.</li>\n</ul>\n<p dir=\"auto\">Each chunk becomes one Solr document with the id <code>&lt;doc_id&gt;_&lt;chunk_index&gt;</code>.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Embeddings (<code>embedding_service.py</code>)</h3><a id=\"user-content-embeddings-embedding_servicepy\" class=\"anchor\" aria-label=\"Permalink: Embeddings (embedding_service.py)\" href=\"#embeddings-embedding_servicepy\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Chunks are embedded by Ollama (<code>/api/embed</code>) in batches of 16. The service checks that the number of vectors and their dimension match the configuration, and raises an <code>EmbeddingError</code> otherwise.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Re-indexing</h3><a id=\"user-content-re-indexing\" class=\"anchor\" aria-label=\"Permalink: Re-indexing\" href=\"#re-indexing\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Uploading a document replaces its chunks in Solr (delete by <code>doc_id</code>, then add).</li>\n<li><code>python -m scripts.index_all</code> deletes everything, adds all chunks in batches, and commits once. This is much faster than deleting and committing document by document.</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Search</h2><a id=\"user-content-search\" class=\"anchor\" aria-label=\"Permalink: Search\" href=\"#search\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\"><code>GET /api/search?q=...&amp;mode=...&amp;limit=...</code></p>\n<table>\n<thead>\n<tr>\n<th>Mode</th>\n<th>How it works</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>keyword</code> (API default)</td>\n<td>BM25 on <code>content</code> (edismax). Best for names, codes and IDs.</td>\n</tr>\n<tr>\n<td><code>semantic</code></td>\n<td>The query is embedded and the nearest chunks are found with KNN (cosine). Finds related ideas, even with other words or in another language.</td>\n</tr>\n<tr>\n<td><code>hybrid</code></td>\n<td>Runs both searches and merges them with Reciprocal Rank Fusion (<code>1 / (60 + rank)</code>), using ranks and not raw scores.</td>\n</tr>\n</tbody>\n</table>\n<p dir=\"auto\">Details:</p>\n<ul dir=\"auto\">\n<li>Results are <strong>collapsed by document</strong>: only the best chunk of each document is returned.</li>\n<li><code>q</code> must have at least 2 characters; <code>limit</code> is between 1 and 50.</li>\n<li>Each result has <code>id</code>, <code>source_path</code>, <code>type</code>, <code>snippet</code>, <code>start</code>, <code>end</code> (audio only), and <code>score</code>. The snippet is cut around the first query word found (accents ignored); with semantic search the words may be absent, so the start of the chunk is shown.</li>\n<li>If Ollama is down, <code>hybrid</code> falls back to keyword search and the response <code>mode</code> says <code>keyword</code>. The frontend shows a notice when the mode used differs from the mode requested.</li>\n<li><code>semantic</code> returns <code>503</code> when embeddings are unavailable, and any mode returns <code>503</code> when Solr is unreachable.</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">API</h2><a id=\"user-content-api\" class=\"anchor\" aria-label=\"Permalink: API\" href=\"#api\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<table>\n<thead>\n<tr>\n<th>Endpoint</th>\n<th>Description</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>GET /api/health</code></td>\n<td>Service status</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>GET /api/search?q=...&amp;mode=keyword|semantic|hybrid</code></td>\n<td>Search with source and audio timestamps</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>GET /api/documents</code></td>\n<td>Paginated document list with <code>type</code> filter (<code>skip</code>, <code>limit</code> 1–100)</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>POST /api/documents</code></td>\n<td>Upload a document, extract its text with Tika, index it</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>POST /api/audio/upload</code></td>\n<td>Upload audio, transcribe, store and index it (optional <code>vad</code>)</td>\n<td>Done; needs more validation on different audio samples</td>\n</tr>\n<tr>\n<td><code>GET /api/documents/{id}</code></td>\n<td>Document details and segments</td>\n<td>Planned</td>\n</tr>\n<tr>\n<td><code>POST /api/ask</code></td>\n<td>RAG answer with sources</td>\n<td>Planned</td>\n</tr>\n</tbody>\n</table>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Frontend</h2><a id=\"user-content-frontend\" class=\"anchor\" aria-label=\"Permalink: Frontend\" href=\"#frontend\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<table>\n<thead>\n<tr>\n<th>Route</th>\n<th>Page</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>/</code></td>\n<td>Dashboard with action cards</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/search</code></td>\n<td>Search bar, mode toggle (Hybrid / Keywords / Meaning), results with audio time ranges</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/documents</code></td>\n<td>Paginated library with type filter</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/upload/documents</code></td>\n<td>Multi-file upload queue (files processed one after another, retry, pagination)</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/audio</code></td>\n<td>Audio library with transcript preview and filename filter</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/audio/upload</code></td>\n<td>Multi-file audio queue with a \"Skip silence (VAD)\" option</td>\n<td>Done</td>\n</tr>\n<tr>\n<td><code>/assistant</code></td>\n<td>AI assistant</td>\n<td>Placeholder</td>\n</tr>\n<tr>\n<td><code>/settings</code></td>\n<td>Settings</td>\n<td>Placeholder</td>\n</tr>\n</tbody>\n</table>\n<p dir=\"auto\">Many component and util files (<code>components/assistant</code>, <code>components/audio</code>, <code>utils/</code>, etc.) are still empty placeholders.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Troubleshooting</h2><a id=\"user-content-troubleshooting\" class=\"anchor\" aria-label=\"Permalink: Troubleshooting\" href=\"#troubleshooting\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\"><strong>Backend does not start (<code>SolrError</code> or <code>Solr schema has mismatched fields</code>)</strong>: Solr is not running, the core <code>documents</code> does not exist, or an existing field has another type. Check <code>curl http://localhost:8983/solr/documents/schema/fields</code>, then follow the rebuild steps in the Solr section.</p>\n<p dir=\"auto\"><strong><code>503</code> on search</strong>: Solr is unreachable, or (for <code>semantic</code>) Ollama is unreachable. Check <code>docker ps</code> and <code>curl http://localhost:11434/api/tags</code>.</p>\n<p dir=\"auto\"><strong><code>Model returned N dimensions, but embedding_dimension is 768</code></strong>: <code>EMBEDDING_DIMENSION</code> does not match <code>EMBEDDING_MODEL</code>. Fix <code>.env</code>, rebuild the Solr core, and run <code>scripts.index_all</code>.</p>\n<p dir=\"auto\"><strong>A document is stuck on <code>extrait</code></strong>: indexing failed during the upload (see the backend logs). Fix the cause and run <code>python -m scripts.index_all</code>.</p>\n<p dir=\"auto\"><strong>Hybrid search shows \"Meaning search is unavailable\"</strong>: Ollama is down, the results are keyword-only.</p>\n<p dir=\"auto\"><strong><code>422</code> with <code>No speech detected in the audio file</code></strong>: the transcription returned no text.</p>\n<ol dir=\"auto\">\n<li>Test with a short audio file containing clear speech.</li>\n<li>Verify that the file is valid and contains audible speech.</li>\n<li>Compare the result with and without the \"Skip silence (VAD)\" option (very quiet speech can be removed by VAD).</li>\n<li>Inspect the backend logs for the complete exception.</li>\n<li>Confirm that the installed versions of faster-whisper and PyAV are compatible.</li>\n</ol>\n<p dir=\"auto\"><strong>Whisper model not found on audio upload</strong>: the model is loaded with <code>local_files_only=True</code>, so <code>models/whisper-base</code> must exist and contain <code>model.bin</code>, <code>config.json</code>, <code>tokenizer.json</code> and <code>vocabulary.txt</code>. Download it with the <code>hf download</code> command in the audio setup section, and start <code>uvicorn</code> from <code>backend/</code> because the path is relative.</p>\n<p dir=\"auto\"><strong><code>422</code> with <code>The audio file could not be decoded</code></strong>: ffmpeg is missing or cannot read the file. Check <code>ffmpeg -version</code>.</p>\n<p dir=\"auto\"><strong><code>502</code> on document upload</strong>: Tika is unreachable. Check <code>docker ps</code> and <code>curl http://localhost:9998/tika</code>.</p>\n<p dir=\"auto\">A successful HTTP response does not always mean a new transcription occurred: a duplicate upload returns the existing document.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Current Development Status</h2><a id=\"user-content-current-development-status\" class=\"anchor\" aria-label=\"Permalink: Current Development Status\" href=\"#current-development-status\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Completed:</p>\n<ul dir=\"auto\">\n<li>FastAPI backend and React/Vite frontend setup</li>\n<li>Backend organized by pipeline stage (<code>extraction/</code>, <code>indexation/</code>, <code>retrieval/</code>)</li>\n<li>MongoDB integration and paginated document listing</li>\n<li>Document extraction with Tika (upload endpoint)</li>\n<li>Audio transcription with faster-whisper (local model, optional VAD)</li>\n<li>Duplicate detection with SHA-256 hashes (file, normalized text, decoded audio)</li>\n<li>Chunking (text and timestamped audio segments)</li>\n<li>Embeddings with Ollama and Solr index (BM25 + dense vectors), automatic schema setup</li>\n<li>Keyword, semantic and hybrid (RRF) search with keyword fallback</li>\n<li>React search page connected to the real API, document and audio libraries, multi-file upload queues</li>\n</ul>\n<p dir=\"auto\">Next steps:</p>\n<ul dir=\"auto\">\n<li>RAG answers with an Ollama LLM and source references (<code>POST /api/ask</code>, <code>app/retrieval/</code>)</li>\n<li>AI Assistant page in the frontend</li>\n<li>Document details page and <code>GET /api/documents/{id}</code></li>\n<li>Move upload logic out of the routers into the <code>extraction/</code> package</li>\n<li>Language detection for documents (currently <code>null</code>)</li>\n<li>Compare Whisper with Wav2Vec2 by WER</li>\n<li>Automated tests for uploads, transcription, indexing and search</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">License</h2><a id=\"user-content-license\" class=\"anchor\" aria-label=\"Permalink: License\" href=\"#license\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">To be determined.</p>\n</article></div>"},"youssef-errachid/e-bank-bank-management-system":{"languages":[{"name":"Java","color":"#b07219","percent":100}],"lastCommit":{"message":"Update author name in README.md","date":"2026-08-07T15:20:57Z","sha":"b8ced24","url":"https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System/commit/b8ced249a8d9c9d0ae79c323ae6c0a2b2d8b7838"},"readmeHtml":"<div id=\"readme\" class=\"md\" data-path=\"README.md\"><article class=\"markdown-body entry-content container-lg\"><div class=\"markdown-heading\" dir=\"auto\"><h1 class=\"heading-element\" dir=\"auto\">E-BANK Banking Management System</h1><a id=\"user-content-e-bank-banking-management-system\" class=\"anchor\" aria-label=\"Permalink: E-BANK Banking Management System\" href=\"#e-bank-banking-management-system\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">A console-based Banking Management System developed in Java using Object-Oriented Programming (OOP) principles.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Features</h2><a id=\"user-content-features\" class=\"anchor\" aria-label=\"Permalink: Features\" href=\"#features\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Create and manage bank clients</li>\n<li>Create regular bank accounts</li>\n<li>Create savings accounts with interest rates</li>\n<li>Deposit money into accounts</li>\n<li>Withdraw money from accounts</li>\n<li>Check account balances</li>\n<li>Transfer money between accounts</li>\n<li>Delete bank accounts</li>\n<li>Display all accounts and customer information</li>\n<li>Export account data to Excel using Apache POI</li>\n</ul>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Technologies Used</h2><a id=\"user-content-technologies-used\" class=\"anchor\" aria-label=\"Permalink: Technologies Used\" href=\"#technologies-used\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Java 11</li>\n<li>Maven</li>\n<li>Apache POI (Excel export)</li>\n</ul>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Project Structure</h2><a id=\"user-content-project-structure\" class=\"anchor\" aria-label=\"Permalink: Project Structure\" href=\"#project-structure\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"snippet-clipboard-content notranslate position-relative overflow-auto\" data-snippet-clipboard-copy-content=\"src/\n├── Account.java\n├── Bank.java\n├── Client.java\n├── Main.java\n├── Person.java\n└── SavingAccount.java\"><pre lang=\"text\" class=\"notranslate\"><code>src/\n├── Account.java\n├── Bank.java\n├── Client.java\n├── Main.java\n├── Person.java\n└── SavingAccount.java\n</code></pre></div>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">OOP Concepts Used</h2><a id=\"user-content-oop-concepts-used\" class=\"anchor\" aria-label=\"Permalink: OOP Concepts Used\" href=\"#oop-concepts-used\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Encapsulation</li>\n<li>Inheritance</li>\n<li>Polymorphism</li>\n<li>Abstraction</li>\n<li>Composition</li>\n</ul>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Requirements</h2><a id=\"user-content-requirements\" class=\"anchor\" aria-label=\"Permalink: Requirements\" href=\"#requirements\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Before running the project, make sure you have installed:</p>\n<ul dir=\"auto\">\n<li>JDK 11 or higher</li>\n<li>Maven 3.6+</li>\n</ul>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Maven Dependencies</h2><a id=\"user-content-maven-dependencies\" class=\"anchor\" aria-label=\"Permalink: Maven Dependencies\" href=\"#maven-dependencies\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">The project uses Apache POI for Excel export functionality.</p>\n<div class=\"highlight highlight-text-xml notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"&lt;dependencies&gt;\n    &lt;dependency&gt;\n        &lt;groupId&gt;org.apache.poi&lt;/groupId&gt;\n        &lt;artifactId&gt;poi&lt;/artifactId&gt;\n        &lt;version&gt;5.2.3&lt;/version&gt;\n    &lt;/dependency&gt;\n\n    &lt;dependency&gt;\n        &lt;groupId&gt;org.apache.poi&lt;/groupId&gt;\n        &lt;artifactId&gt;poi-ooxml&lt;/artifactId&gt;\n        &lt;version&gt;5.2.3&lt;/version&gt;\n    &lt;/dependency&gt;\n&lt;/dependencies&gt;\"><pre>&lt;<span class=\"pl-ent\">dependencies</span>&gt;\n    &lt;<span class=\"pl-ent\">dependency</span>&gt;\n        &lt;<span class=\"pl-ent\">groupId</span>&gt;org.apache.poi&lt;/<span class=\"pl-ent\">groupId</span>&gt;\n        &lt;<span class=\"pl-ent\">artifactId</span>&gt;poi&lt;/<span class=\"pl-ent\">artifactId</span>&gt;\n        &lt;<span class=\"pl-ent\">version</span>&gt;5.2.3&lt;/<span class=\"pl-ent\">version</span>&gt;\n    &lt;/<span class=\"pl-ent\">dependency</span>&gt;\n\n    &lt;<span class=\"pl-ent\">dependency</span>&gt;\n        &lt;<span class=\"pl-ent\">groupId</span>&gt;org.apache.poi&lt;/<span class=\"pl-ent\">groupId</span>&gt;\n        &lt;<span class=\"pl-ent\">artifactId</span>&gt;poi-ooxml&lt;/<span class=\"pl-ent\">artifactId</span>&gt;\n        &lt;<span class=\"pl-ent\">version</span>&gt;5.2.3&lt;/<span class=\"pl-ent\">version</span>&gt;\n    &lt;/<span class=\"pl-ent\">dependency</span>&gt;\n&lt;/<span class=\"pl-ent\">dependencies</span>&gt;</pre></div>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Build the Project</h2><a id=\"user-content-build-the-project\" class=\"anchor\" aria-label=\"Permalink: Build the Project\" href=\"#build-the-project\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Run the following command inside the project directory:</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"mvn clean package\"><pre>mvn clean package</pre></div>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Run the Application</h2><a id=\"user-content-run-the-application\" class=\"anchor\" aria-label=\"Permalink: Run the Application\" href=\"#run-the-application\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Using Maven</h3><a id=\"user-content-using-maven\" class=\"anchor\" aria-label=\"Permalink: Using Maven\" href=\"#using-maven\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"mvn exec:java -Dexec.mainClass=&quot;Main&quot;\"><pre>mvn exec:java -Dexec.mainClass=<span class=\"pl-s\"><span class=\"pl-pds\">\"</span>Main<span class=\"pl-pds\">\"</span></span></pre></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Using JAR File</h3><a id=\"user-content-using-jar-file\" class=\"anchor\" aria-label=\"Permalink: Using JAR File\" href=\"#using-jar-file\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">After building the project:</p>\n<div class=\"highlight highlight-source-shell notranslate position-relative overflow-auto\" dir=\"auto\" data-snippet-clipboard-copy-content=\"java -jar target/banking-management-system-1.0.0.jar\"><pre>java -jar target/banking-management-system-1.0.0.jar</pre></div>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Main Menu</h2><a id=\"user-content-main-menu\" class=\"anchor\" aria-label=\"Permalink: Main Menu\" href=\"#main-menu\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"snippet-clipboard-content notranslate position-relative overflow-auto\" data-snippet-clipboard-copy-content=\"1. Display all accounts\n2. Create account\n3. Check balance\n4. Deposit money\n5. Withdraw money\n6. Delete account\n7. Create savings account\n8. Export accounts to Excel\n9. Transfer money\n0. Exit\"><pre lang=\"text\" class=\"notranslate\"><code>1. Display all accounts\n2. Create account\n3. Check balance\n4. Deposit money\n5. Withdraw money\n6. Delete account\n7. Create savings account\n8. Export accounts to Excel\n9. Transfer money\n0. Exit\n</code></pre></div>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Excel Export</h2><a id=\"user-content-excel-export\" class=\"anchor\" aria-label=\"Permalink: Excel Export\" href=\"#excel-export\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">The application exports account information into:</p>\n<div class=\"snippet-clipboard-content notranslate position-relative overflow-auto\" data-snippet-clipboard-copy-content=\"bank_accounts.xlsx\"><pre lang=\"text\" class=\"notranslate\"><code>bank_accounts.xlsx\n</code></pre></div>\n<p dir=\"auto\">The exported file contains:</p>\n<ul dir=\"auto\">\n<li>Account Number</li>\n<li>Customer Name</li>\n<li>Account Type</li>\n<li>Balance</li>\n</ul>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Example Workflow</h2><a id=\"user-content-example-workflow\" class=\"anchor\" aria-label=\"Permalink: Example Workflow\" href=\"#example-workflow\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ol dir=\"auto\">\n<li>Create a client</li>\n<li>Create a regular or savings account</li>\n<li>Deposit money</li>\n<li>Withdraw money</li>\n<li>Check balance</li>\n<li>Export data to Excel</li>\n</ol>\n<hr>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Author</h2><a id=\"user-content-author\" class=\"anchor\" aria-label=\"Permalink: Author\" href=\"#author\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Youssef Errachid</p>\n</article></div>"},"youssef-errachid/e-social-systems":{"languages":[{"name":"Java","color":"#b07219","percent":99.66},{"name":"CSS","color":"#663399","percent":0.34}],"lastCommit":{"message":"first commit for this project","date":"2026-03-06T15:12:47Z","sha":"7c509c9","url":"https://github.com/Youssef-Errachid/e-Social-Systems/commit/7c509c9a6204c777c63f2d3421e22a2a86df40b1"},"readmeHtml":null},"youssef-errachid/finpay":{"languages":[{"name":"Java","color":"#b07219","percent":100}],"lastCommit":{"message":"Merge pull request #4 from Youssef-Errachid/feature/junit1","date":"2026-03-02T10:16:05Z","sha":"f242ced","url":"https://github.com/Youssef-Errachid/FinPay/commit/f242ced7cd0f2e317b25e3969153080f0e35c0db"},"readmeHtml":null},"youssef-errachid/xtrade-app":{"languages":[{"name":"Java","color":"#b07219","percent":100}],"lastCommit":{"message":"Merge pull request #1 from Youssef-Errachid/Xtrade_part2","date":"2026-02-03T11:59:27Z","sha":"708215a","url":"https://github.com/Youssef-Errachid/Xtrade-App/commit/708215a5b2108528e652c0220a4edcc1eb11cbc3"},"readmeHtml":null},"youssef-errachid/system-de-gestion-de-cours-en-line":{"languages":[{"name":"Java","color":"#b07219","percent":100}],"lastCommit":{"message":"first version","date":"2025-11-12T23:22:00Z","sha":"cd1ca05","url":"https://github.com/Youssef-Errachid/System-de-gestion-de-cours-en-line/commit/cd1ca058c593201d929128890c63db4164860f14"},"readmeHtml":null},"youssef-errachid/calculator-project":{"languages":[{"name":"JavaScript","color":"#f1e05a","percent":100}],"lastCommit":{"message":"Update calculator.js","date":"2025-09-29T09:38:17Z","sha":"ba45c15","url":"https://github.com/Youssef-Errachid/calculator-project/commit/ba45c159ad590ca5e231d9b5d41095019c1916b8"},"readmeHtml":null},"youssef-errachid/math-quiz-game":{"languages":[{"name":"C++","color":"#f34b7d","percent":100}],"lastCommit":{"message":"Create README.md","date":"2025-05-08T09:09:48Z","sha":"18e2c9a","url":"https://github.com/Youssef-Errachid/Math-Quiz-Game/commit/18e2c9a9af6eb6137fb6b0f75b5598a7af482261"},"readmeHtml":"<div id=\"readme\" class=\"md\" data-path=\"README.md\"><article class=\"markdown-body entry-content container-lg\"><div class=\"markdown-heading\" dir=\"auto\"><h1 class=\"heading-element\" dir=\"auto\">C++ Math Quiz Game</h1><a id=\"user-content-c-math-quiz-game\" class=\"anchor\" aria-label=\"Permalink: C++ Math Quiz Game\" href=\"#c-math-quiz-game\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">This is a console-based <em>Math Quiz Game</em> written in C++. The game generates arithmetic questions of varying difficulty and tests the user's math skills.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Features</h2><a id=\"user-content-features\" class=\"anchor\" aria-label=\"Permalink: Features\" href=\"#features\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Multiple difficulty levels:\n<ul dir=\"auto\">\n<li>Easy</li>\n<li>Medium</li>\n<li>Hard</li>\n<li>Mixed (random difficulty)</li>\n</ul>\n</li>\n<li>Arithmetic operations:\n<ul dir=\"auto\">\n<li>Addition (+)</li>\n<li>Subtraction (-)</li>\n<li>Multiplication (Ã—)</li>\n<li>Division (/)</li>\n<li>Mixed (random operation)</li>\n</ul>\n</li>\n<li>Feedback for correct and incorrect answers</li>\n<li>Colored screen feedback:\n<ul dir=\"auto\">\n<li>Green background for correct answers</li>\n<li>Red background and alert sound for wrong answers</li>\n</ul>\n</li>\n<li>Score tracking (right and wrong answers)</li>\n<li>Pass/fail result at the end</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">How It Works</h2><a id=\"user-content-how-it-works\" class=\"anchor\" aria-label=\"Permalink: How It Works\" href=\"#how-it-works\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ol dir=\"auto\">\n<li>The program initializes a set number of math questions.</li>\n<li>For each question, the user is prompted to input an answer.</li>\n<li>The program checks the answer and gives immediate feedback.</li>\n<li>At the end, it displays the total score and whether the user passed.</li>\n</ol>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Code Overview</h2><a id=\"user-content-code-overview\" class=\"anchor\" aria-label=\"Permalink: Code Overview\" href=\"#code-overview\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li><strong>enum enQuestionsLevel</strong>: Defines difficulty levels.</li>\n<li><strong>enum enOperationType</strong>: Defines operation types.</li>\n<li><strong>struct stQuestion</strong>: Represents a single quiz question.</li>\n<li><strong>struct stQuizz</strong>: Represents the entire quiz session.</li>\n<li><em>Key functions</em>:\n<ul dir=\"auto\">\n<li>GenerateQuestion() â€” Creates a question based on selected difficulty and operation.</li>\n<li>AskAndCorrectQuestionListAnswers() â€” Asks questions and evaluates answers.</li>\n<li>PlayMathGame() â€” Main quiz logic controller.</li>\n</ul>\n</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Build &amp; Run</h2><a id=\"user-content-build--run\" class=\"anchor\" aria-label=\"Permalink: Build &amp; Run\" href=\"#build--run\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Requirements:</h3><a id=\"user-content-requirements\" class=\"anchor\" aria-label=\"Permalink: Requirements:\" href=\"#requirements\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>C++ compiler (like g++)</li>\n<li>Compatible with Windows (uses system(\"color\") for screen feedback)</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Compile:</h3><a id=\"user-content-compile\" class=\"anchor\" aria-label=\"Permalink: Compile:\" href=\"#compile\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">bash\ng++ -o MathQuiz MathQuiz.cpp</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h3 class=\"heading-element\" dir=\"auto\">Run:</h3><a id=\"user-content-run\" class=\"anchor\" aria-label=\"Permalink: Run:\" href=\"#run\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">bash\n./MathQuiz</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Sample Output</h2><a id=\"user-content-sample-output\" class=\"anchor\" aria-label=\"Permalink: Sample Output\" href=\"#sample-output\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">Question [1/5]\n7 + 3 = 10\nCorrect!</p>\n<p dir=\"auto\">...</p>\n<p dir=\"auto\">Quiz Completed! Right Answers: 4, Wrong Answers: 1\nYou Passed the Quiz!</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Notes</h2><a id=\"user-content-notes\" class=\"anchor\" aria-label=\"Permalink: Notes\" href=\"#notes\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>The game uses srand(time(NULL)) to ensure randomization.</li>\n<li>Division by zero is safely handled by returning 0.</li>\n<li>You can change the number of questions or difficulty level by editing PlayMathGame().</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">License</h2><a id=\"user-content-license\" class=\"anchor\" aria-label=\"Permalink: License\" href=\"#license\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">This project is open-source and available for learning and personal use.</p>\n</article></div>"},"youssef-errachid/rock-paper-scissrock-paper-scissors-gameors-game":{"languages":[{"name":"C++","color":"#f34b7d","percent":100}],"lastCommit":{"message":"Create README.md","date":"2025-05-07T14:20:59Z","sha":"8abd577","url":"https://github.com/Youssef-Errachid/Rock-Paper-ScissRock-Paper-Scissors-gameors-game/commit/8abd5771c74e50fec47bfc44105dfa969febdb73"},"readmeHtml":"<div id=\"readme\" class=\"md\" data-path=\"README.md\"><article class=\"markdown-body entry-content container-lg\"><div class=\"markdown-heading\" dir=\"auto\"><h1 class=\"heading-element\" dir=\"auto\">Rock-Paper-Scissors Game</h1><a id=\"user-content-rock-paper-scissors-game\" class=\"anchor\" aria-label=\"Permalink: Rock-Paper-Scissors Game\" href=\"#rock-paper-scissors-game\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">This is a simple Rock-Paper-Scissors game built in C++ using Visual Studio.</p>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">How to Play</h2><a id=\"user-content-how-to-play\" class=\"anchor\" aria-label=\"Permalink: How to Play\" href=\"#how-to-play\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>The user chooses Rock, Paper, or Scissors.</li>\n<li>The computer randomly selects its choice.</li>\n<li>The winner is determined by classic rules:\n<ul dir=\"auto\">\n<li>Rock beats Scissors</li>\n<li>Scissors beats Paper</li>\n<li>Paper beats Rock</li>\n</ul>\n</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">How to Run</h2><a id=\"user-content-how-to-run\" class=\"anchor\" aria-label=\"Permalink: How to Run\" href=\"#how-to-run\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ol dir=\"auto\">\n<li>Open the .sln file in Visual Studio.</li>\n<li>Build the solution.</li>\n<li>Run the program from Visual Studio.</li>\n</ol>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">Features</h2><a id=\"user-content-features\" class=\"anchor\" aria-label=\"Permalink: Features\" href=\"#features\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<ul dir=\"auto\">\n<li>Console-based interface</li>\n<li>Random computer moves</li>\n<li>Simple win/lose logic</li>\n</ul>\n<div class=\"markdown-heading\" dir=\"auto\"><h2 class=\"heading-element\" dir=\"auto\">License</h2><a id=\"user-content-license\" class=\"anchor\" aria-label=\"Permalink: License\" href=\"#license\"><svg data-component=\"Octicon\" class=\"octicon octicon-link\" viewBox=\"0 0 16 16\" version=\"1.1\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z\"></path></svg></a></div>\n<p dir=\"auto\">This project is open-source and free to use.</p>\n</article></div>"}}}
```

# public/hackerrank-data.json

```json
{
  "generatedAt": "2026-12-15T18:44:19.632Z",
  "source": "api",
  "profile": {
    "username": "yousseferrachid1",
    "name": "Youssef Errachid",
    "country": "Morocco",
    "level": 5,
    "avatar": "https://hrcdn.net/s3_pub/hr-avatars/a351fc16-a327-46da-ac35-b3a48ed2b09a/150x150.png",
    "url": "https://www.hackerrank.com/profile/yousseferrachid1"
  },
  "badges": [
    {
      "name": "Java",
      "stars": 2,
      "category": "Language Proficiency"
    },
    {
      "name": "Problem Solving",
      "stars": 5,
      "category": "Problem Solving"
    }
  ],
  "certificates": [
    {
      "title": "Java (Basic)",
      "url": "https://www.hackerrank.com/certificates/..."
    },
    {
      "title": "Problem Solving (Basic)",
      "url": "https://www.hackerrank.com/certificates/..."
    }
  ],
  "stats": {
    "level": 5,
    "country": "Morocco",
    "totalProblemsSolved": 7,
    "totalSubmissions": 17,
    "tracks": {
      "java": {
        "score": 58,
        "rank": 1096970,
        "level": 5,
        "solved": 7,
        "name": "Java"
      }
    }
  }
}
```

# public/icons.svg

This is a file of the type: SVG Image

# public/images/calculator.png

This is a binary file of the type: Image

# public/images/course-management.png

This is a binary file of the type: Image

# public/images/docai.webp

This is a binary file of the type: Image

# public/images/E-bank.png

This is a binary file of the type: Image

# public/images/e-social-systems.png

This is a binary file of the type: Image

# public/images/finpay.png

This is a binary file of the type: Image

# public/images/healthcare.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-25.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-41.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-51.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-59.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-02-09.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-44.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-54.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-40.png

This is a binary file of the type: Image

# public/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-50.png

This is a binary file of the type: Image

# public/images/library-system.png

This is a binary file of the type: Image

# public/images/math-quiz-game.png

This is a binary file of the type: Image

# public/images/profile.png

This is a binary file of the type: Image

# public/images/rock-paper-scissors.png

This is a binary file of the type: Image

# public/images/todo-list.png

This is a binary file of the type: Image

# public/images/XTrade.png

This is a binary file of the type: Image

# public/stackoverflow-data.json

```json
{
  "generatedAt": "2026-12-15T18:44:21.022Z",
  "source": "api",
  "profile": {
    "id": "27313124",
    "name": "Youssef Errachid",
    "link": "https://stackoverflow.com/users/27313124/youssef-errachid",
    "avatar": "https://i.sstatic.net/TUruLbJj.png?s=256",
    "memberSince": "2024-09-13T09:57:33.000Z"
  },
  "reputation": 1,
  "badges": {
    "gold": 0,
    "silver": 0,
    "bronze": 2
  },
  "answers": 1,
  "questions": 0,
  "topTags": [],
  "topPosts": [
    {
      "title": "My ECS task mapped with portMapping = 9200 but the application end point is running only in port 8080",
      "score": 0,
      "link": "https://stackoverflow.com/a/80022766",
      "isAnswer": true
    }
  ]
}
```

# public/thank-you.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank You</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        box-sizing: border-box;
        background: #0a192f;
        color: #ccd6f6;
        font-family: "Inter", Arial, sans-serif;
        text-align: center;
      }
      h1 {
        margin: 0 0 16px;
      }
      p {
        margin: 0 0 24px;
      }
      a {
        color: #64ffda;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Thank You!</h1>
      <p>Your message has been sent successfully.</p>
      <a href="/">Return to Portfolio</a>
    </main>
  </body>
</html>

```

# README.md

```md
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
    \`\`\`bash
    git clone https://github.com/Youssef-Errachid/portfolio-website.git
    cd portfolio-website
    \`\`\`

2.  **Install dependencies:**
    \`\`\`bash
    npm install
    \`\`\`

3.  **Start the development server:**
    \`\`\`bash
    npm run dev
    \`\`\`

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

```

# scripts/dockerhub/fetch.mjs

```mjs
/**
 * Fetches Docker Hub data ONCE at build time and saves it to public/dockerhub-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run dockerhub:fetch → force a refresh manually
 *
 * The browser NEVER calls hub.docker.com. This script:
 * - Tries the Docker Hub REST API (10s timeout, 1 retry)
 * - Validates, writes atomically, exits 0 on any error (never fails the build)
 */

import { existsSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { loadEnvFile, fetchWithRetry } from '../lib/common.mjs';

const DOCKERHUB_USERNAME = 'errachid';
const OUT = fileURLToPath(new URL('../../public/dockerhub-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

const BASE_URL = 'https://hub.docker.com/v2';

// Load .env.local for local development (same as GitHub fetcher - no override, strips quotes)
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[dockerhub] Using cached public/dockerhub-data.json (run "npm run dockerhub:fetch" to refresh)');
    process.exit(0);
  }
}

// Fetch user profile
async function fetchUserProfile() {
  try {
    const data = await fetchWithRetry(`${BASE_URL}/users/${DOCKERHUB_USERNAME}/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json',
      },
    });
    return data;
  } catch (err) {
    console.warn('[dockerhub] Failed to fetch user profile:', err.message);
    return null;
  }
}

// Fetch repositories with pagination
async function fetchRepositories() {
  const repos = [];
  let nextUrl = `${BASE_URL}/namespaces/${DOCKERHUB_USERNAME}/repositories/?page_size=100`;

  while (nextUrl) {
    try {
      const data = await fetchWithRetry(nextUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
        },
      });

      if (data.results) {
        repos.push(...data.results);
      }
      nextUrl = data.next || null;
    } catch (err) {
      console.warn('[dockerhub] Failed to fetch repositories:', err.message);
      break;
    }
  }

  return repos;
}

// Shape the data for the frontend
function shapeData(profile, repos) {
  const publicRepos = repos.filter(r => !r.is_private).length;
  const totalPulls = repos.reduce((sum, r) => sum + (r.pull_count || 0), 0);
  const totalStars = repos.reduce((sum, r) => sum + (r.star_count || 0), 0);

  // Sort repositories by pull count descending
  const sortedRepos = [...repos]
    .filter(r => !r.is_private)
    .sort((a, b) => (b.pull_count || 0) - (a.pull_count || 0));

  const generatedAt = new Date().toISOString();

  return {
    generatedAt,
    profile: {
      username: DOCKERHUB_USERNAME,
      displayName: 'YOUSSEF ERRACHID', // As specified
      avatar: profile?.avatar_url || '',
      url: `https://hub.docker.com/u/${DOCKERHUB_USERNAME}`,
      publicRepos,
      totalPulls,
      totalStars,
      description: profile?.description || '',
    },
    repositories: sortedRepos.map(r => ({
      id: r.id,
      name: r.name,
      namespace: r.namespace,
      description: r.description || '',
      isPrivate: r.is_private,
      isAutomated: r.is_automated,
      canEdit: r.can_edit,
      starCount: r.star_count || 0,
      pullCount: r.pull_count || 0,
      lastUpdated: r.last_updated,
      repoUrl: `https://hub.docker.com/r/${DOCKERHUB_USERNAME}/${r.name}`,
    })),
  };
}

// Validate shaped data
function validateData(data) {
  if (!data || !data.profile || !Array.isArray(data.repositories)) {
    throw new Error('Invalid data structure');
  }
  return true;
}

// Main execution
async function main() {
  try {
    console.log('[dockerhub] Fetching Docker Hub data...');

    const [profile, repos] = await Promise.all([
      fetchUserProfile(),
      fetchRepositories(),
    ]);

    // If both profile and repositories failed, keep the existing snapshot
    if (!profile && repos.length === 0) {
      console.warn('[dockerhub] Both profile and repositories failed — keeping existing snapshot');
      if (existsSync(OUT)) {
        console.log('[dockerhub] Keeping the previous public/dockerhub-data.json');
      }
      process.exit(0);
    }

    const shaped = shapeData(profile, repos);
    validateData(shaped);

    // Ensure output directory exists
    await mkdir(dirname(OUT), { recursive: true });

    // Write atomically
    const tempPath = `${OUT}.tmp`;
    await writeFile(tempPath, JSON.stringify(shaped, null, 2));
    await rename(tempPath, OUT);

    console.log('[dockerhub] Saved', shaped.repositories.length, 'repositories');
    console.log('[dockerhub] Public repos:', shaped.profile.publicRepos);
    console.log('[dockerhub] Total pulls:', shaped.profile.totalPulls.toLocaleString());
  } catch (err) {
    console.error('[dockerhub] Error:', err.message);
    // Never fail the build - exit 0
    process.exit(0);
  }
}

main();
```

# scripts/fetch-all.mjs

```mjs
/**
 * Wrapper to run GitHub, HackerRank, Stack Overflow, and Docker Hub fetch scripts independently.
 * All scripts run regardless of each other's outcome.
 * Only GitHub can fail the build: with REQUIRE_GITHUB_TOKEN=1 in CI, a GitHub failure exits non-zero.
 * HackerRank, Stack Overflow, and Docker Hub always fall back and exit 0.
 */
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const scripts = [
  { name: 'GitHub', path: resolve('scripts/github/fetch.mjs') },
  { name: 'HackerRank', path: resolve('scripts/hackerrank/fetch.mjs') },
  { name: 'Stack Overflow', path: resolve('scripts/stackoverflow/fetch.mjs') },
  { name: 'Docker Hub', path: resolve('scripts/dockerhub/fetch.mjs') },
];

const args = process.argv.slice(2);
const force = args.includes('--force');
const isCI = process.env.CI || process.env.NETLIFY || process.env.VERCEL;

let anySuccess = false;
let githubFailed = false;

for (const script of scripts) {
  const scriptArgs = force ? ['--force'] : [];
  const result = spawnSync('node', [script.path, ...scriptArgs], {
    stdio: 'inherit',
    env: { ...process.env, FORCE: force ? '1' : '' },
  });

  if (result.status === 0) {
    console.log(`[fetch-all] ${script.name}: OK`);
    anySuccess = true;
  } else {
    console.error(`[fetch-all] ${script.name}: FAILED (exit code ${result.status})`);
    if (script.name === 'GitHub') githubFailed = true;
  }
}

// In CI with REQUIRE_GITHUB_TOKEN=1, fail if GitHub failed
const requireToken = process.env.REQUIRE_GITHUB_TOKEN === '1';
if (isCI && requireToken && githubFailed) {
  console.error('[fetch-all] GitHub fetch failed in CI with REQUIRE_GITHUB_TOKEN=1');
  process.exit(1);
}

// Otherwise, succeed if at least one script succeeded
if (!anySuccess) {
  console.error('[fetch-all] All fetch scripts failed');
  process.exit(1);
}

console.log('[fetch-all] Done');
```

# scripts/github/fetch.mjs

```mjs
/**
 * Fetches GitHub data ONCE at build time and saves it to public/github-data.json.
 * Visitors then load a static file — no rate limits, faster page load, and the
 * token (if any) never reaches the browser.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run github:fetch → force a refresh manually
 *
 * Optional: set GITHUB_TOKEN (in .env.local locally, in host build env vars in production)
 * to unlock the real 1-year contribution calendar + pinned repos via GraphQL
 * AND to fetch project details (languages, last commit, README) for each project.
 *
 * This script validates data before writing, writes atomically, and exits non-zero
 * on fetch or validation failure only when REQUIRE_GITHUB_TOKEN=1.
 */

import { existsSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { GITHUB_USERNAME, shapeGithubData, validateShapedData } from './shape.mjs';
import { cleanReadme } from './readme.mjs';
import { REPO_KEYS } from '../lib/projects.js';
import { loadEnvFile } from '../lib/common.mjs';

const OUT = fileURLToPath(new URL('../../public/github-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

// Project keys derived from PROJECTS data — only these get projectDetails
const PROJECT_KEYS = new Set(REPO_KEYS);

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const token = process.env.GITHUB_TOKEN;
const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;
const requireToken = process.env.REQUIRE_GITHUB_TOKEN === '1';

if (!force && !requireToken && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[github] Using cached public/github-data.json (run "npm run github:fetch" to refresh)');
    process.exit(0);
  }
}

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': `${GITHUB_USERNAME}-portfolio`,
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const readmeHeaders = {
  ...headers,
  Accept: 'application/vnd.github.html+json', // Returns HTML rendered by GitHub
};

async function rest(path, customHeaders = headers) {
  const res = await fetch(`https://api.github.com${path}`, { headers: customHeaders });
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json();
}

// GraphQL query for: profile, stats, repos (paginated), pinned, calendar, project details (languages, last commit)
const QUERY = `
query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name description url homepageUrl stargazerCount forkCount pushedAt
          primaryLanguage { name }
        }
      }
    }
    repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, orderBy: {field: PUSHED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name description url homepageUrl stargazerCount forkCount pushedAt
        isFork
        primaryLanguage { name }
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name color } }
        }
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 1) {
                nodes {
                  message
                  committedDate
                  oid
                  url
                }
              }
            }
          }
        }
      }
    }
  }
}`;

async function graphql() {
  if (!token) return null;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USERNAME } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(json.errors?.[0]?.message || `GraphQL → ${res.status}`);
  }
  return json.data.user;
}

// Fetch README as HTML from REST API and sanitize with cleanReadme
async function fetchReadmeHtml(owner, repo) {
  if (!token) {
    console.warn('[github] No GITHUB_TOKEN — skipping README fetch (rate limit)');
    return null;
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, { headers: readmeHeaders });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`GET /repos/${owner}/${repo}/readme → ${res.status}`);
    }
    const text = await res.text();
    let html;
    try {
      const data = JSON.parse(text);
      html = data.html;
    } catch {
      // If not JSON, assume it's already HTML
      html = text;
    }
    return html ? cleanReadme(html, owner, repo) : null;
  } catch (err) {
    if (err.message.includes('404')) {
      return null; // No README
    }
    console.warn(`[github] README fetch failed for ${owner}/${repo}: ${err.message}`);
    return null;
  }
}

try {
  if (requireToken && !token) {
    throw new Error('REQUIRE_GITHUB_TOKEN=1 but no GITHUB_TOKEN provided');
  }
  if ((process.env.CI || process.env.NETLIFY || process.env.VERCEL) && !token) {
    console.warn('[github] WARNING: No GITHUB_TOKEN set in CI/production — calendar will be 30-day only, no pinned repos, no project details (languages, last commit, README).');
  }

  const [user, repos, events, graph] = await Promise.all([
    rest(`/users/${GITHUB_USERNAME}`),
    rest(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
    rest(`/users/${GITHUB_USERNAME}/events/public?per_page=100`).catch((err) => {
      console.warn(`[github] Activity skipped: ${err.message}`);
      return [];
    }),
    graphql().catch((err) => {
      if (requireToken) throw err;
      console.warn(`[github] GraphQL skipped: ${err.message}`);
      return null;
    }),
  ]);

  // Process project details from GraphQL if available — only for portfolio projects
  const projectDetails = {};
  if (graph?.repositories?.nodes) {
    for (const repo of graph.repositories.nodes) {
      const key = `${GITHUB_USERNAME}/${repo.name}`.toLowerCase();
      if (!repo.isFork && PROJECT_KEYS.has(key)) {
        // Languages: compute by bytes from GraphQL (edge.node has name and color)
        const totalBytes = repo.languages?.edges?.reduce((sum, e) => sum + e.size, 0) || 0;
        const languages = repo.languages?.edges?.map((e) => ({
          name: e.node?.name,
          color: e.node?.color,
          percent: totalBytes ? Math.round((e.size / totalBytes) * 10000) / 100 : 0,
        })) || [];

        // Last commit
        const lastCommitNode = repo.defaultBranchRef?.target?.history?.nodes?.[0];
        const lastCommit = lastCommitNode ? {
          message: lastCommitNode.message.split('\n')[0],
          date: lastCommitNode.committedDate,
          sha: lastCommitNode.oid.slice(0, 7),
          url: lastCommitNode.url,
        } : null;

        // README: fetch rendered HTML from REST API
        const readmeHtml = await fetchReadmeHtml(GITHUB_USERNAME, repo.name);

        projectDetails[key] = { languages, lastCommit, readmeHtml };
      }
    }
  }

  const data = shapeGithubData({ user, repos, events, graph, projectDetails });

  // Validate before writing
  validateShapedData(data, GITHUB_USERNAME);

  // Write atomically: write to temp file, then rename
  await mkdir(dirname(OUT), { recursive: true });
  const tempFile = OUT + '.tmp';
  await writeFile(tempFile, JSON.stringify(data));
  await rename(tempFile, OUT);

  // Check projectDetails coverage for PROJECTS
  const projectKeys = [...PROJECT_KEYS];
  const projectDetailsKeys = Object.keys(data.projectDetails);
  const missingProjects = projectKeys.filter(k => !projectDetailsKeys.includes(k));

  console.log(
    `[github] Saved ${repos.length} repos, ${data.activity.length} activity items, ` +
      `${data.calendar.total} contributions (${data.calendar.source}${token ? '' : ' — add GITHUB_TOKEN for full year + pinned + project details'})`
  );
  console.log(`[github] calendar.source: ${data.calendar.source}`);
  console.log(`[github] pinned repos: ${data.pinned.length}`);
  console.log(`[github] projectDetails entries: ${projectDetailsKeys.length}`);
  console.log(`[github] projectDetails coverage: ${projectDetailsKeys.length}/${projectKeys.length}`);
  if (missingProjects.length > 0) {
    console.log(`[github] WARNING: Missing projectDetails for: ${missingProjects.join(', ')}`);
  }
  console.log(`[github] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);
} catch (err) {
  console.warn(`[github] Could not fetch GitHub data: ${err.message}`);
  if (requireToken) {
    console.error('[github] REQUIRE_GITHUB_TOKEN=1: GitHub snapshot refresh failed. Exiting.');
    process.exit(1);
  }
  console.warn(
    existsSync(OUT)
      ? '[github] Keeping the previous public/github-data.json'
      : '[github] No snapshot — the site will show an error state'
  );
}

```

# scripts/github/readme.mjs

```mjs
/**
 * Cleans and sanitizes GitHub README HTML at build time.
 */

import { JSDOM } from 'jsdom';
import DOMPurify from 'dompurify';

const window = new JSDOM('').window;
const purify = DOMPurify(window);

export function cleanReadme(html, owner, repo) {
  const baseUrl = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
  const doc = new JSDOM(html).window.document;
  const isAbsolute = (url) => /^(https?:|data:|mailto:|#)/i.test(url);
  const clean = (path) => path.replace(/^\.?\//, '');

  // Remove dangerous elements
  doc.querySelectorAll('script, iframe, style, object, embed, form').forEach((el) => el.remove());

  // Remove event handlers
  doc.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      if (attr.name.startsWith('on')) el.removeAttribute(attr.name);
    });
  });

  // Fix image URLs
  doc.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!isAbsolute(src)) {
      img.setAttribute('src', baseUrl + clean(src));
    }
    img.setAttribute('loading', 'lazy');
  });

  // Fix link URLs
  doc.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) return;
    if (/^javascript:/i.test(href)) {
      a.removeAttribute('href');
      return;
    }
    if (!isAbsolute(href)) {
      a.setAttribute('href', `https://github.com/${owner}/${repo}/blob/HEAD/${clean(href)}`);
    }
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });

  // Sanitize with DOMPurify
  return purify.sanitize(doc.body.innerHTML);
}

```

# scripts/github/shape.mjs

```mjs
/**
 * Pure GitHub data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/github/fetch.mjs to produce public/github-data.json.
 */

import { REPO_KEYS } from '../lib/projects.js';

export const GITHUB_USERNAME = 'Youssef-Errachid';

const DAY = 24 * 60 * 60 * 1000;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data, username) {
  const requiredKeys = [
    'generatedAt',
    'profile',
    'languages',
    'latest',
    'pinned',
    'repoMap',
    'calendar',
    'activity',
    'lastPush',
    'projectDetails',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.login || data.profile.login !== username) {
    throw new Error(`Profile login mismatch: expected ${username}, got ${data.profile?.login}`);
  }

  // Validate calendar structure
  if (!data.calendar?.weeks || !Array.isArray(data.calendar.weeks)) {
    throw new Error('Invalid calendar structure');
  }

  // Validate projectDetails structure
  if (!data.projectDetails || typeof data.projectDetails !== 'object') {
    throw new Error('projectDetails is missing or invalid');
  }

  return true;
}

/**
 * Main shaping function - pure, no side effects.
 */
export function shapeGithubData({ user, repos, events = [], graph = null, projectDetails = {} }) {
  if (!Array.isArray(repos) || repos.length === 0) {
    throw new Error('GitHub repository response is empty or invalid');
  }
  const own = repos.filter((r) => !r.fork);

  const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

  // Languages: compute by number of repositories
  const langCount = {};
  own.forEach((r) => {
    if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
  });
  const languages = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / (own.length || 1)) * 100),
    }));

  // repoMap: only include repos that appear in PROJECTS, keyed by lowercase "owner/repo"
  // This avoids collisions and shrinks the file
  const projectRepoKeys = new Set(REPO_KEYS);

  const repoMap = {};
  repos.forEach((r) => {
    const key = `${r.owner?.login || GITHUB_USERNAME}/${r.name}`.toLowerCase();
    if (projectRepoKeys.has(key)) {
      repoMap[key] = {
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        pushedAt: r.pushed_at,
        homepage: r.homepage,
      };
    }
  });

  const latest = [...own]
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6)
    .map((r) => ({
      id: String(r.id),
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
    }));

  const pinned = (graph?.pinnedItems?.nodes || []).filter(Boolean).map((n) => ({
    id: n.url,
    name: n.name,
    description: n.description,
    url: n.url,
    homepage: n.homepageUrl,
    language: n.primaryLanguage?.name ?? null,
    stars: n.stargazerCount,
    forks: n.forkCount,
    pushedAt: n.pushedAt,
  }));

  const calendar = graph?.contributionsCollection
    ? calendarFromGraph(graph.contributionsCollection.contributionCalendar)
    : calendarFromEvents(events);

  // Compute lastPush from repos list (non-fork with latest pushed_at)
  const lastPush = findLastPushFromRepos(own);

  return {
    generatedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name || user.login,
      avatar: user.avatar_url,
      bio: user.bio,
      url: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
    },
    languages,
    latest,
    pinned,
    repoMap,
    calendar,
    activity: events.map(describeEvent).filter(Boolean).slice(0, 8),
    lastPush,
    projectDetails,
  };
}

/* ── Contribution calendar ─────────────────────────────────── */

function calendarFromGraph(cal) {
  return {
    source: 'graphql',
    total: cal.totalContributions,
    label: 'in the last year',
    weeks: cal.weeks.map((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
    ),
  };
}

/** Without a token we can only see ~30 days of public events — build a 5-week grid from them. */
function calendarFromEvents(events) {
  const counts = {};
  events.forEach((e) => {
    const day = e.created_at.slice(0, 10);
    // Don't rely on payload.size (GitHub no longer sends it). Count each push as 1.
    const weight = 1;
    counts[day] = (counts[day] || 0) + weight;
  });

  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const start = today - (now.getUTCDay() + 28) * DAY; // Sunday, 4 weeks before this week

  const weeks = [];
  let total = 0;
  for (let w = 0; w < 5; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const time = start + (w * 7 + d) * DAY;
      if (time > today) break;
      const date = new Date(time).toISOString().slice(0, 10);
      const count = counts[date] || 0;
      total += count;
      week.push({ date, count });
    }
    if (week.length) weeks.push(week);
  }
  return { source: 'events', total, label: 'in the last 30 days', weeks };
}

/* ── Activity feed ─────────────────────────────────────────── */

const cap = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

export function describeEvent(e) {
  const p = e.payload || {};
  let icon;
  let text;

  switch (e.type) {
    case 'PushEvent': {
      // GitHub no longer sends payload.size — don't show a count
      icon = 'fas fa-code-commit';
      text = 'Pushed to';
      break;
    }
    case 'CreateEvent':
      icon = 'fas fa-plus';
      text = p.ref_type === 'repository' ? 'Created repository' : `Created ${p.ref_type} ${p.ref || ''} in`;
      break;
    case 'PullRequestEvent':
      icon = 'fas fa-code-pull-request';
      text = `${cap(p.action)} a pull request in`;
      break;
    case 'IssuesEvent':
      icon = 'fas fa-circle-dot';
      text = `${cap(p.action)} an issue in`;
      break;
    case 'WatchEvent':
      icon = 'fas fa-star';
      text = 'Starred';
      break;
    case 'ForkEvent':
      icon = 'fas fa-code-branch';
      text = 'Forked';
      break;
    case 'ReleaseEvent':
      icon = 'fas fa-tag';
      text = 'Published a release in';
      break;
    case 'PublicEvent':
      icon = 'fas fa-lock-open';
      text = 'Made public';
      break;
    default:
      return null;
  }

  return {
    id: e.id,
    icon,
    text,
    repo: e.repo.name,
    url: `https://github.com/${e.repo.name}`,
    at: e.created_at,
  };
}

/* ── "Currently working on" ────────────────────────────────── */
/** Compute lastPush from repos list: non-fork repo with latest pushed_at */
function findLastPushFromRepos(ownRepos) {
  const recent = [...ownRepos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
  return recent ? { repo: recent.name, url: recent.html_url, at: recent.pushed_at } : null;
}


```

# scripts/hackerrank/fetch.mjs

```mjs
/**
 * Fetches HackerRank data ONCE at build time and saves it to public/hackerrank-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run hackerrank:fetch → force a refresh manually
 *
 * The browser NEVER calls hackerrank.com. This script:
 * - Tries the HackerRank REST endpoints (10s timeout, 1 retry)
 * - Merges with manual data (scripts/hackerrank/shape.mjs)
 * - Validates, writes atomically, exits 0 on any error (never fails the build)
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { HACKERRANK_USERNAME, shapeHackerRankData, validateShapedData } from './shape.mjs';
import { loadEnvFile, fetchWithRetry } from '../lib/common.mjs';

const OUT = fileURLToPath(new URL('../../public/hackerrank-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

const USERNAME = HACKERRANK_USERNAME;
const BASE_URL = 'https://www.hackerrank.com/rest/hackers';

const ENDPOINTS = [
  { key: 'badges', path: `/${USERNAME}/badges` },
  { key: 'scores_elo', path: `/${USERNAME}/scores_elo` },
  { key: 'submission_histories', path: `/${USERNAME}/submission_histories` },
  { key: 'recent_challenges', path: `/${USERNAME}/recent_challenges` },
];

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[hackerrank] Using cached public/hackerrank-data.json (run "npm run hackerrank:fetch" to refresh)');
    process.exit(0);
  }
}

// Load manual data (primary source)
let manual;
try {
  const manualPath = fileURLToPath(new URL('../../src/data/hackerrank.manual.json', import.meta.url));
  manual = JSON.parse(readFileSync(manualPath, 'utf8'));
} catch (err) {
  console.error('[hackerrank] Failed to read manual data:', err.message);
  process.exit(1);
}

// Try to fetch from API
let apiData = null;
try {
  const results = await Promise.allSettled(
    ENDPOINTS.map(({ key, path }) =>
      fetchWithRetry(`${BASE_URL}${path}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
        },
      }).then(data => ({ key, data })).catch(err => ({ key, error: err.message }))
    )
  );

  const api = {};
  for (const result of results) {
    if (result.status === 'fulfilled') {
      const { key, data, error } = result.value;
      if (error) {
        console.warn(`[hackerrank] ${key}: ${error}`);
      } else if (data) {
        api[key] = data;
        console.log(`[hackerrank] ${key}: OK`);
      }
    } else {
      console.warn(`[hackerrank] ${result.reason}`);
    }
  }
  // If all endpoints failed, api will be empty - treat as no API data
  apiData = Object.keys(api).length ? api : null;
} catch (err) {
  console.warn('[hackerrank] API fetch failed:', err.message);
}

// Shape data (merge manual + API)
const data = shapeHackerRankData({ manual, api: apiData });

// Validate
try {
  validateShapedData(data, HACKERRANK_USERNAME);
} catch (err) {
  console.warn('[hackerrank] Validation failed:', err.message);
  // If validation fails and we have an existing snapshot, keep it
  if (existsSync(OUT)) {
    console.warn('[hackerrank] Validation failed — keeping existing snapshot');
    console.log('[hackerrank] Keeping the previous public/hackerrank-data.json');
    process.exit(0);
  }
}

// Write atomically
await mkdir(dirname(OUT), { recursive: true });
const tempFile = OUT + '.tmp';
await writeFile(OUT + '.tmp', JSON.stringify(data, null, 2));
await rename(OUT + '.tmp', OUT);

const source = data.source === 'api' ? 'api' : 'manual';
const badgeCount = data.badges?.length || 0;
const certCount = data.certificates?.length || 0;
const trackCount = Object.keys(data.stats?.tracks || {}).length;

console.log(`[hackerrank] Saved snapshot (source: ${source})`);
console.log(`[hackerrank] badges: ${badgeCount}, certificates: ${certCount}, tracks: ${trackCount}`);
console.log(`[hackerrank] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);

// Always exit 0 - never fail the build
process.exit(0);
```

# scripts/hackerrank/shape.mjs

```mjs
/**
 * Pure HackerRank data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/hackerrank/fetch.mjs to produce public/hackerrank-data.json.
 */

export const HACKERRANK_USERNAME = 'yousseferrachid1';

const DAY = 24 * 60 * 60 * 1000;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data, username) {
  const requiredKeys = [
    'generatedAt',
    'source',
    'profile',
    'badges',
    'certificates',
    'stats',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.username || data.profile.username !== username) {
    throw new Error(`Profile username mismatch: expected ${username}, got ${data.profile?.username}`);
  }

  if (!Array.isArray(data.badges)) {
    throw new Error('badges array is missing or invalid');
  }

  if (!Array.isArray(data.certificates)) {
    throw new Error('certificates array is missing or invalid');
  }

  if (typeof data.stats !== 'object' || data.stats === null) {
    throw new Error('stats object is missing or invalid');
  }

  if (data.source !== 'api' && data.source !== 'manual') {
    throw new Error('source must be "api" or "manual"');
  }

  return true;
}

/**
 * Main shaping function - pure, no side effects.
 * Merges API data with manual file. API wins for badges and stats.
 * Certificates ALWAYS come from manual file.
 */
export function shapeHackerRankData({ manual, api = null }) {
  const profile = {
    username: manual.username,
    name: manual.profile?.name || '',
    country: manual.profile?.country || '',
    level: manual.profile?.level || 1,
    avatar: manual.profile?.avatar || '',
    url: manual.profileUrl || `https://www.hackerrank.com/profile/${manual.username}`,
  };

  // Badges: merge manual + API (API wins by name)
  const manualBadges = manual.badges || [];
  const apiBadges = api?.badges?.models || [];
  const badgeMap = new Map();

  for (const badge of manualBadges) {
    badgeMap.set(badge.name.toLowerCase(), { ...badge, source: 'manual' });
  }
  for (const badge of apiBadges) {
    const name = badge.badge_name || badge.category_name;
    if (name) {
      badgeMap.set(name.toLowerCase(), {
        name,
        stars: badge.stars || badge.total_stars || 0,
        category: badge.category_name || 'General',
        source: 'api',
      });
    }
  }

  // Badges for UI: flatten for display
  const badges = Array.from(badgeMap.values()).map(b => ({
    name: b.name,
    stars: b.stars || 0,
    category: b.category || 'General',
  }));

  // Certificates: ONLY from manual file (API doesn't provide this)
  const certificates = manual.certificates || [];

  // Stats: merge manual + API (API wins where present)
  const manualStats = manual.stats || {};
  const apiScores = api?.scores_elo || [];

  const formatTrackName = (slug) =>
    slug
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  const trackStats = {};
  const mergeTrack = (rawSlug, incoming = {}) => {
    if (!rawSlug) return;
    const slug = String(rawSlug).replace(/_/g, '-');
    const merged = { ...trackStats[slug] };
    for (const [key, value] of Object.entries(incoming)) {
      if (value !== undefined && value !== null) merged[key] = value;
    }
    trackStats[slug] = { ...merged, name: formatTrackName(slug) };
  };

  for (const [slug, track] of Object.entries(manualStats.tracks || {})) {
    mergeTrack(slug, track);
  }
  for (const track of apiScores) {
    mergeTrack(track.slug, {
      score: track.practice?.score,
      rank: track.practice?.rank,
      level: track.contest?.level,
    });
  }

  // Keep only meaningful tracks: positive score or solved problems
  const filteredTrackStats = Object.fromEntries(
    Object.entries(trackStats).filter(
      ([, track]) => track.score > 0 || track.solved > 0
    )
  );

  // Total submissions from submission_histories
  let totalSubmissions = manualStats.totalSubmissions || 0;
  if (api?.submission_histories) {
    const sum = Object.values(api.submission_histories).reduce((sum, count) => sum + (count || 0), 0);
    if (sum > 0) totalSubmissions = sum;
  }

  const stats = {
    level: manualStats.level || 1,
    country: manualStats.country || '',
    totalProblemsSolved: manualStats.totalProblemsSolved || 0,
    totalSubmissions,
    tracks: filteredTrackStats,
  };

  return {
    generatedAt: new Date().toISOString(),
    source: api ? 'api' : 'manual',
    profile,
    badges,
    certificates,
    stats,
  };
}
```

# scripts/lib/common.mjs

```mjs
/**
 * Shared utilities for build-time fetch scripts (Node.js only).
 * Provides common fetch helpers and env loading.
 */

import { existsSync, readFileSync } from 'node:fs';

/**
 * Load .env.local for local development.
 * Does NOT override existing environment variables.
 * Strips quotes from values.
 */
export function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

/**
 * Fetch with timeout (default 10s) using AbortController.
 */
export async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.json();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

/**
 * Fetch with retry logic (default 1 retry = 2 attempts total).
 */
export async function fetchWithRetry(url, options = {}, retries = 1, timeoutMs = 10000) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetchWithTimeout(url, options, timeoutMs);
    } catch (err) {
      if (attempt === retries) throw err;
      console.warn(`Retry ${attempt + 1}/${retries} for ${url}: ${err.message}`);
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}
```

# scripts/lib/projects.js

```js
/**
 * Portfolio Projects — Build-time copy for scripts.
 * Plain ESM, no React/JSX, no browser-only APIs.
 * Used by: scripts/github/fetch.mjs, scripts/github/shape.mjs
 * Keep in sync with src/data/projects.js
 */

export const PROJECTS = [
  {
    id: 'doc-audio-search',
    cat: 'python',
    img: '/images/docai.webp',
    alt: 'Intelligent Document & Audio Search – RAG search over documents and audio',
    github: 'https://github.com/Youssef-Errachid/intelligent-document-audio-search--system',
    title: 'Intelligent Document & Audio Search – RAG Search System',
    desc: 'A full-stack search engine over PDFs, DOCX, CSV, XML and audio recordings, with keyword, semantic and hybrid search plus an AI assistant that answers with cited sources.',
    tech: ['Python', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Whisper', 'Apache Tika', 'Docker'],
    overview:
      'An internship project: a RAG-based system that makes documents and audio searchable by keywords or by meaning. Files go through an extraction pipeline (Tika with OCR for documents, ffmpeg + faster-whisper for audio), get stored in MongoDB, then indexed in Solr for both BM25 keyword search and vector (KNN) search. A FastAPI backend serves the search and the assistant to a React frontend, and every result points back to its source file, with timestamps for audio.',
    features: [
      'Hybrid search merging BM25 and vector results with Reciprocal Rank Fusion',
      'AI assistant (RAG) powered by a local LLM through Ollama, citing the passages it used',
      'Audio transcription with timestamps, so results jump to the exact moment',
      'OCR extraction for scanned documents via Apache Tika',
      'Duplicate detection with file, audio and text hashes (SHA-256)',
      'Falls back to keyword search automatically when the embedding model is down',
    ],
    challenges:
      'My first project in Python and FastAPI. The hardest part was combining keyword and semantic results whose scores are not comparable, which I solved with rank-based fusion (RRF), and keeping the assistant grounded in the documents instead of inventing answers.',
    screenshots: [
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-25.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-41.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-51.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-59.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-02-09.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-44.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-54.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-40.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-50.png',
    ],
  },
  {
    id: 'e-social',
    cat: 'java',
    img: '/images/e-social-systems.png',
    alt: 'e-Social Systems – Java EE Social Security Management Platform',
    github: 'https://github.com/Youssef-Errachid/e-Social-Systems.git',
    title: 'e-Social Systems – Enterprise Social Security Application',
    desc: 'A full-stack Java EE app that simulates a social security platform for managing employers, workers, declarations, and contribution rules.',
    tech: ['Java EE', 'Servlets & JSP', 'JPA / Hibernate', 'MySQL', 'Tomcat', 'MVC Architecture'],
  },
  {
    id: 'finpay',
    cat: 'java',
    img: '/images/finpay.png',
    alt: 'FinPay – Payment Management System',
    github: 'https://github.com/Youssef-Errachid/FinPay',
    title: 'FinPay – Payment & Invoicing Management System',
    desc: 'A Java FinTech app for managing clients, invoices, payments, commissions, and financial reports in one place.',
    tech: ['Java', 'JDBC', 'MySQL', 'PDF Generation', 'Excel Export', 'OOP', 'Maven'],
  },
  {
    id: 'xtrade',
    cat: 'java',
    img: '/images/XTrade.png',
    alt: 'XTrade – Simplified Trading System',
    github: 'https://github.com/Youssef-Errachid/Xtrade-App',
    title: 'XTrade – Simplified Trading System',
    desc: 'A Java console app that simulates trading with portfolios, asset transactions, and transaction history tracking.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'ebank',
    cat: 'java',
    img: '/images/E-bank.png',
    alt: 'E-BANK – Bank Management System',
    github: 'https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System',
    title: 'E-BANK – Bank Management System',
    desc: 'A Java console banking app for managing accounts, deposits, withdrawals, transfers, and basic account operations.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'course',
    cat: 'java',
    img: '/images/course-management.png',
    alt: 'Online Course Management System – Java Console App',
    github: 'https://github.com/Youssef-Errachid/System-de-gestion-de-cours-en-line.git',
    title: 'EduManager – Online Course Management System',
    desc: 'A Java console app for managing students, instructors, courses, and registrations in an online learning system.',
    tech: ['Java', 'OOP', 'Collections Framework', 'Console App', 'Input Validation'],
  },
  {
    id: 'library',
    cat: 'javascript',
    img: '/images/library-system.png',
    alt: 'Library Management System – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Library-Management-System',
    title: 'BiblioManager – Library Management System',
    desc: 'A Node.js console app that simulates library operations for books, subscribers, and borrowing transactions.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Relational Logic', 'State Management'],
  },
  {
    id: 'todo',
    cat: 'javascript',
    img: '/images/todo-list.png',
    alt: 'To-Do List – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Todo-List-Manager',
    title: 'Taskify – Interactive To-Do List Manager',
    desc: 'A Node.js console app for creating, updating, completing, and organizing daily tasks with CRUD operations.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'CRUD Operations', 'Array Manipulation'],
  },
  {
    id: 'calculator',
    cat: 'javascript',
    img: '/images/calculator.png',
    alt: 'JavaScript Console Calculator App',
    github: 'https://github.com/Youssef-Errachid/calculator-project',
    title: 'JS CALCULATOR – JavaScript Console App',
    desc: 'A Node.js console calculator for arithmetic and scientific operations with history tracking and validation.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Data Validation', 'Data Structures'],
  },
  {
    id: 'rps',
    cat: 'cpp',
    img: '/images/rock-paper-scissors.png',
    alt: 'Rock Paper Scissors Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Rock-Paper-ScissRock-Paper-Scissors-gameors-game/tree/master',
    title: 'ROCK PAPER SCISSORS GAME – C++ Console App',
    desc: 'A C++ console game where players compete against the computer in Rock, Paper, Scissors with score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Logic'],
  },
  {
    id: 'mathquiz',
    cat: 'cpp',
    img: '/images/math-quiz-game.png',
    alt: 'Math Quiz Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Math-Quiz-Game/blob/master/MathOperationsQuiz.cpp',
    title: 'MATH QUIZ GAME – C++ Console App',
    desc: 'A C++ quiz game that generates math questions with multiple difficulty levels and score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Generation'],
  },
];

/**
 * Extract lowercase "owner/repo" key from a GitHub URL.
 * Handles .git suffix, /tree/branch, /blob/path, etc.
 */
export function repoKeyFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return `${owner}/${repo}`.replace(/\.git$/, '').toLowerCase();
  } catch {
    return '';
  }
}

/** Get all repo keys for this portfolio */
export const REPO_KEYS = PROJECTS.map(p => repoKeyFromUrl(p.github)).filter(Boolean);

// TODO(verify): library-management-system and todo-list-manager are missing from GitHub API response.
// Check if these repos exist on GitHub with these exact names (case-sensitive), or if they are private/forks.
// URLs: Library-Management-System, Todo-List-Manager
```

# scripts/stackoverflow/fetch.mjs

```mjs
/**
 * Fetches Stack Overflow data ONCE at build time and saves it to public/stackoverflow-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev           → runs this first (skips if the file is < 30 min old)
 *   npm run build         → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run stackoverflow:fetch → force a refresh manually
 *
 * Optional: set STACKEXCHANGE_KEY (in .env.local locally, in host build env vars in production)
 * to raise anonymous quota from 300 to 10,000 requests/day.
 *
 * This script validates data before writing, writes atomically, and NEVER fails the build.
 * A Stack Overflow problem must NEVER fail the build.
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import {
  STACKOVERFLOW_USER_ID,
  STACKOVERFLOW_API_BASE,
  shapeStackOverflowData,
  validateShapedData,
} from './shape.mjs';
import { loadEnvFile, fetchWithTimeout } from '../lib/common.mjs';

const OUT = fileURLToPath(new URL('../../public/stackoverflow-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const apiKey = process.env.STACKEXCHANGE_KEY || '';
const KEY_PARAM = apiKey ? `&key=${encodeURIComponent(apiKey)}` : '';
const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[stackoverflow] Using cached public/stackoverflow-data.json (run "npm run stackoverflow:fetch" to refresh)');
    process.exit(0);
  }
}

// Load manual fallback data
let manual;
try {
  const manualPath = fileURLToPath(new URL('../../src/data/stackoverflow.manual.json', import.meta.url));
  manual = JSON.parse(readFileSync(manualPath, 'utf8'));
} catch (err) {
  console.warn('[stackoverflow] No manual fallback file, using minimal defaults');
  manual = { id: STACKOVERFLOW_USER_ID, profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`, name: 'Youssef Errachid' };
}

// Module-level timestamp to respect API backoff across all requests
let nextAllowedAt = 0;

async function waitForBackoff() {
  const now = Date.now();
  if (nextAllowedAt > now) {
    const waitMs = nextAllowedAt - now;
    console.warn(`[stackoverflow] Respecting API backoff, waiting ${waitMs}ms`);
    await new Promise(r => setTimeout(r, waitMs));
  }
}

// Fetch with bounded retries (max 2 extra attempts = 3 total) and honor backoff in successful responses
async function fetchWithBackoff(url, options = {}) {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await waitForBackoff();
    try {
      const data = await fetchWithTimeout(url, options);
      // Stack Exchange returns backoff in the JSON body of successful responses
      if (data && typeof data.backoff === 'number' && data.backoff > 0) {
        nextAllowedAt = Date.now() + data.backoff * 1000;
        console.warn(`[stackoverflow] API returned backoff=${data.backoff}s, will wait before next request`);
      }
      return data;
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      const isTimeout = err.name === 'AbortError';
      console.warn(`[stackoverflow] Attempt ${attempt}/${maxAttempts} failed for ${url}: ${err.message}${isTimeout ? ' (timeout)' : ''}`);
      await new Promise(r => setTimeout(r, 500 * attempt));
    }
  }
}

// Build API URLs
const base = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}?site=stackoverflow${KEY_PARAM}`;
const profileUrl = `${base}&filter=!9Z(-wzftf`;
const tagsUrl = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}/top-tags?site=stackoverflow${KEY_PARAM}&pagesize=10`;
const answersUrl = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}/answers?site=stackoverflow${KEY_PARAM}&order=desc&sort=votes&pagesize=5&filter=!9Z(-wzu0T`;

// Try to fetch from API
let apiData = null;
try {
  console.log('[stackoverflow] Fetching profile...');
  const [profileRes, tagsRes, answersRes] = await Promise.allSettled([
    fetchWithBackoff(profileUrl),
    fetchWithBackoff(tagsUrl),
    fetchWithBackoff(answersUrl),
  ]);

  const api = {};
  if (profileRes.status === 'fulfilled') {
    api.profile = profileRes.value;
    console.log(`[stackoverflow] profile: OK (quota_remaining: ${profileRes.value.quota_remaining})`);
  } else {
    console.warn(`[stackoverflow] profile failed: ${profileRes.reason?.message}`);
  }

  if (tagsRes.status === 'fulfilled') {
    api.topTags = tagsRes.value;
    console.log(`[stackoverflow] top-tags: OK (quota_remaining: ${tagsRes.value.quota_remaining})`);
  } else {
    console.warn(`[stackoverflow] top-tags failed: ${tagsRes.reason?.message}`);
  }

  if (answersRes.status === 'fulfilled') {
    api.topAnswers = answersRes.value;
    console.log(`[stackoverflow] answers: OK (quota_remaining: ${answersRes.value.quota_remaining})`);

    // Fetch question titles for top answers
    const questionIds = Array.from(new Set(
      (answersRes.value.items || [])
        .map(a => a.question_id)
        .filter(Boolean)
    ));

    if (questionIds.length > 0) {
      const idsParam = questionIds.join(';');
      const questionsUrl = `${STACKOVERFLOW_API_BASE}/questions/${idsParam}?site=stackoverflow${KEY_PARAM}&filter=!9Z(-wzftf`;
      console.log('[stackoverflow] Fetching question titles...');
      try {
        const qData = await fetchWithBackoff(questionsUrl);
        api.questionTitles = {};
        for (const q of qData.items || []) {
          api.questionTitles[q.question_id] = q.title;
        }
        console.log(`[stackoverflow] questions: OK (quota_remaining: ${qData.quota_remaining})`);
      } catch (err) {
        console.warn(`[stackoverflow] questions failed: ${err.message}`);
      }
    }
  } else {
    console.warn(`[stackoverflow] answers failed: ${answersRes.reason?.message}`);
  }

  apiData = api;
} catch (err) {
  console.warn('[stackoverflow] API fetch failed:', err.message);
}

// Shape data (merge manual + API)
const data = shapeStackOverflowData({ api: apiData, manual });

// Validate
try {
  validateShapedData(data);
} catch (err) {
  console.warn('[stackoverflow] Validation failed:', err.message);
  // Don't exit - write manual-only data
}

// If only manual data and we have an existing snapshot, keep the existing one
if (data.source === 'manual' && existsSync(OUT)) {
  console.warn('[stackoverflow] API unavailable and manual-only data — keeping existing snapshot');
  console.log('[stackoverflow] Keeping the previous public/stackoverflow-data.json');
  process.exit(0);
}

// Write atomically
await mkdir(dirname(OUT), { recursive: true });
const tempFile = OUT + '.tmp';
await writeFile(tempFile, JSON.stringify(data, null, 2));
await rename(tempFile, OUT);

const source = data.source === 'api' ? 'api' : 'manual';
const rep = data.reputation;
const badges = data.badges;
const answers = data.answers;
const tagsCount = data.topTags.length;
const postsCount = data.topPosts.length;

console.log(`[stackoverflow] Saved snapshot (source: ${source})`);
console.log(`[stackoverflow] reputation: ${rep}, badges: ${badges.gold}/${badges.silver}/${badges.bronze}, answers: ${answers}, topTags: ${tagsCount}, topPosts: ${postsCount}`);
console.log(`[stackoverflow] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);

// Always exit 0 - never fail the build
process.exit(0);
```

# scripts/stackoverflow/shape.mjs

```mjs
/**
 * Pure Stack Overflow data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/stackoverflow/fetch.mjs to produce public/stackoverflow-data.json.
 */

export const STACKOVERFLOW_USER_ID = '27313124';
export const STACKOVERFLOW_API_BASE = 'https://api.stackexchange.com/2.3';
export const MIN_REPUTATION_TO_SHOW = 50;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data) {
  const requiredKeys = [
    'generatedAt',
    'source',
    'profile',
    'reputation',
    'badges',
    'answers',
    'questions',
    'topTags',
    'topPosts',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.id || String(data.profile.id) !== STACKOVERFLOW_USER_ID) {
    throw new Error(`Profile ID mismatch: expected ${STACKOVERFLOW_USER_ID}, got ${data.profile?.id}`);
  }

  if (!Number.isFinite(data.reputation) || data.reputation < 0) {
    throw new Error('reputation must be a non-negative number');
  }

  if (typeof data.badges !== 'object' || data.badges === null) {
    throw new Error('badges object is missing or invalid');
  }
  if (!Number.isFinite(data.badges.gold) || !Number.isFinite(data.badges.silver) || !Number.isFinite(data.badges.bronze)) {
    throw new Error('badges.gold/silver/bronze must be numbers');
  }

  if (!Number.isFinite(data.answers) || data.answers < 0) {
    throw new Error('answers must be a non-negative number');
  }
  if (!Number.isFinite(data.questions) || data.questions < 0) {
    throw new Error('questions must be a non-negative number');
  }

  if (!Array.isArray(data.topTags)) {
    throw new Error('topTags must be an array');
  }
  for (const tag of data.topTags) {
    if (!tag.name || !Number.isFinite(tag.count)) {
      throw new Error('topTags items must have name (string) and count (number)');
    }
  }

  if (!Array.isArray(data.topPosts)) {
    throw new Error('topPosts must be an array');
  }
  for (const post of data.topPosts) {
    if (!post.title || !post.link || !Number.isFinite(post.score) || typeof post.isAnswer !== 'boolean') {
      throw new Error('topPosts items must have title, link, score (number), isAnswer (boolean)');
    }
  }

  if (data.source !== 'api' && data.source !== 'manual') {
    throw new Error('source must be "api" or "manual"');
  }

  return true;
}

/**
 * Decode HTML entities (e.g., &amp; → &, &#39; → ', &lt; → <, &gt; → >)
 */
function decodeHtmlEntities(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&copy;/g, '©')
    .replace(/&reg;/g, '®')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');
}

/**
 * Main shaping function - pure, no side effects.
 * Merges API data with manual fallback. API wins where present.
 */
export function shapeStackOverflowData({ api = null, manual = null }) {
  // Manual fallback data (from src/data/stackoverflow.manual.json)
  const manualProfile = manual || {
    id: STACKOVERFLOW_USER_ID,
    profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`,
    name: 'Youssef Errachid',
  };

  // Default shaped structure (manual fallback)
  const defaultData = {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile: {
      id: manualProfile.id,
      name: manualProfile.name,
      link: manualProfile.profileUrl,
      avatar: '',
      memberSince: '',
    },
    reputation: 0,
    badges: { gold: 0, silver: 0, bronze: 0 },
    answers: 0,
    questions: 0,
    topTags: [],
    topPosts: [],
  };

  // If no API data, return manual fallback
  if (!api || !api.profile?.items?.length) {
    return defaultData;
  }

  const profile = api.profile.items[0];
  const reputation = Number(profile.reputation) || 0;
  const badgeCounts = profile.badge_counts || { gold: 0, silver: 0, bronze: 0 };
  // Use profile counts, but fall back to actual fetched items if profile shows 0
  const answersCount = Number(profile.answer_count) || (Array.isArray(api.topAnswers?.items) ? api.topAnswers.items.length : 0);
  const questionsCount = Number(profile.question_count) || 0; // We don't fetch questions
  const creationDate = profile.creation_date ? new Date(profile.creation_date * 1000).toISOString() : '';

  // Top tags
  const topTags = Array.isArray(api.topTags?.items)
    ? api.topTags.items
        .map(t => ({
          name: decodeHtmlEntities(t.tag_name || ''),
          count: Number(t.answer_score || t.question_score || 0),
        }))
        .filter(t => t.name && t.count > 0)
        .slice(0, 10)
    : [];

  // Top posts (answers + questions)
  const topPosts = [];

  // Process top answers
  if (Array.isArray(api.topAnswers?.items)) {
    for (const ans of api.topAnswers.items.slice(0, 5)) {
      const qid = ans.question_id;
      const title = api.questionTitles?.[qid] || `Answer on Stack Overflow`;
      topPosts.push({
        title: decodeHtmlEntities(title),
        score: Number(ans.score) || 0,
        link: `https://stackoverflow.com/a/${ans.answer_id}`,
        isAnswer: true,
      });
    }
  }

  // Process top questions (if we had that endpoint - we don't, but keep structure)
  if (Array.isArray(api.topQuestions?.items)) {
    for (const q of api.topQuestions.items.slice(0, 5)) {
      topPosts.push({
        title: decodeHtmlEntities(q.title || ''),
        score: Number(q.score) || 0,
        link: q.link || `https://stackoverflow.com/q/${q.question_id}`,
        isAnswer: false,
      });
    }
  }

  // Sort by score descending
  topPosts.sort((a, b) => b.score - a.score);

  return {
    generatedAt: new Date().toISOString(),
    source: 'api',
    profile: {
      id: String(profile.user_id),
      name: decodeHtmlEntities(profile.display_name || manualProfile.name),
      link: profile.link || manualProfile.profileUrl,
      avatar: profile.profile_image || '',
      memberSince: creationDate,
    },
    reputation,
    badges: {
      gold: Number(badgeCounts.gold) || 0,
      silver: Number(badgeCounts.silver) || 0,
      bronze: Number(badgeCounts.bronze) || 0,
    },
    answers: answersCount,
    questions: questionsCount,
    topTags,
    topPosts: topPosts.slice(0, 5),
  };
}
```

# src/animations/config.js

```js
/**
 * Centralized GSAP animation configuration.
 * All timing, easing, and feature flags live here for easy tuning.
 */

// Master toggle — set to false to disable all GSAP animations instantly
export const ANIMATIONS_ENABLED = true;

// Global defaults
export const EASE = 'power3.out';
export const DURATION = 0.8;
export const STAGGER = 0.08;

// ScrollTrigger reveal start point
// "top 85%" means: trigger when the element's top hits 85% of viewport height
export const REVEAL_START = 'top 85%';

// Reduced motion: lighter stagger and distance values
export const REDUCED_STAGGER = 0;
export const REDUCED_DISTANCE = 0;

// Mobile breakpoints
export const MOBILE_BREAKPOINT = 768;
export const TABLET_BREAKPOINT = 1024;

// Distances for reveals (desktop vs mobile)
export const REVEAL_DISTANCE_DESKTOP = 32;
export const REVEAL_DISTANCE_MOBILE = 12;

// CountUp animation duration
export const COUNTUP_DURATION = 1.2;

// Magnetic hover strength
export const MAGNETIC_STRENGTH = 0.3;

// Scroll progress bar height
export const SCROLL_PROGRESS_HEIGHT = 3;

// Debounce delay for ScrollTrigger.refresh()
export const REFRESH_DEBOUNCE = 150;

// Scroll hint (Instagram Reels-style first-visit peek)
export const SCROLL_HINT = {
  // Distance will be calculated at runtime; these are max clamps
  MAX_DISTANCE_DESKTOP: 180,
  MAX_DISTANCE_MOBILE: 120,
  // Minimum peek distance to even bother (if About already visible, skip)
  MIN_PEEK_DISTANCE: 20,
  // Timing (seconds)
  DELAY_AFTER_REVEAL: 3.0,   // wait 3s after page load before starting
  DURATION_UP: 0.45,         // upward movement
  HOLD_DURATION: 0.15,       // pause at top
  DURATION_DOWN: 0.6,        // return down
  INTERRUPT_RETURN_DURATION: 0.2, // quick return when user interrupts
  // Easing
  EASE_UP: 'power2.out',
  EASE_DOWN: 'power2.inOut',
};
```

# src/animations/gsap.js

```js
/**
 * Centralized GSAP registration and exports.
 * Import from here everywhere: import { gsap, ScrollTrigger, SplitText, useGSAP } from '../animations/gsap';
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

// Register plugins once
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Global defaults — overridden by config values where needed
gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

// Helper: refresh ScrollTrigger with debounce
let refreshTimeout = null;
export function scheduleRefresh(delay = 150) {
  if (refreshTimeout) clearTimeout(refreshTimeout);
  refreshTimeout = setTimeout(() => {
    ScrollTrigger.refresh();
    refreshTimeout = null;
  }, delay);
}

// Helper: check if user prefers reduced motion
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Helper: check if device supports hover (non-touch)
export const supportsHover = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Helper: check if mobile viewport
export const isMobile = () => window.innerWidth < 768;

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

# src/App.jsx

```jsx
import { useState, useEffect } from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import { Projects } from './features/github/components';
import { ProfileSwitcher } from './features/profile-switcher';
import { NetworkSection } from './features/network/components';
import { HackerRankProvider } from './features/hackerrank/HackerRankProvider';
import { StackOverflowProvider } from './features/stackoverflow/StackOverflowProvider';
import { DockerHubProvider } from './features/dockerhub/DockerHubProvider';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { CONTACT_INFO } from './constants/contact';
import { useSectionRestore } from './hooks/useSectionRestore';

/**
 * Root application component.
 * Wires together all sections preserving the exact original layout.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('#hero');

  // Section-based scroll restoration (must be called early)
  useSectionRestore({ activeSection });

  // Track active section for header highlighting
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Track footer visibility to hide side rails when footer is in view
  useEffect(() => {
    const footer = document.querySelector('footer.site-footer');
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle('footer-visible', entry.isIntersecting);
      },
      { rootMargin: '0px 0px -100px 0px' }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <Background />
      <Header activeSection={activeSection} />
      
      {/* Side Rails: Social icons (left) + Vertical email (right) */}
      <nav className="social-rail" aria-label="Social links">
        <ul>
          <li>
            <a href={CONTACT_INFO.x} target="_blank" rel="noopener noreferrer" aria-label="X">
              <i className="fab fa-x-twitter"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
          </li>
          <li>
            <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
          </li>
        </ul>
      </nav>
      
      <aside className="email-rail" aria-label="Email contact">
        <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
      </aside>

      <main className="container">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <HackerRankProvider>
          <StackOverflowProvider>
            <DockerHubProvider>
              <ProfileSwitcher />
            </DockerHubProvider>
          </StackOverflowProvider>
        </HackerRankProvider>
        <NetworkSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

# src/components/About.jsx

```jsx
import { useReveal } from "../hooks/useReveal";

/**
 * About section — preserves all original HTML structure, inline styles, and classes.
 */
export default function About() {
  const aboutRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section id="about" className="section-container" tabIndex={-1} ref={aboutRef}>
      <h2 className="section-heading" data-reveal>About Me</h2>
      <div className="about-inner">
        <div className="about-text">
          <p data-reveal>
            Hello! My name is Youssef and I enjoy creating things that live on
            the internet. My interest in software development started back
            when I began dissecting complex problems and realized the power of
            architecting elegant solutions.
          </p>
          <p data-reveal>
            At 25, I completed ENAA&apos;s Full-Stack Java &amp; React bootcamp
            (2026) and I am now interning at SNRT. My journey is driven by an
            unwavering passion for technology and a proactive, self-taught
            approach. I dedicate my time to personal projects, mastering robust
            backend logic, and crafting intuitive user interfaces.
          </p>
          <p data-reveal>Here are a few principles that drive my work:</p>
          <ul
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              margin: '20px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
            }}
          >
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Algorithmic Prowess
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Project-Centric Dev
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Full-Stack Aspiration
            </li>
            <li data-reveal>
              <i className="fas fa-caret-right" style={{ color: 'var(--accent)', marginRight: '5px' }}></i>
              Perpetual Growth
            </li>
          </ul>

          <div className="about-stats">
            <div className="stat-item" data-reveal>
              <div className="stat-num">2+</div>
              <div className="stat-text">Years of Coding Experience</div>
            </div>
            <div className="stat-item" data-reveal>
              <div className="stat-num">10+</div>
              <div className="stat-text">Completed Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

```

# src/components/Background.jsx

```jsx
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../animations/gsap';

/**
 * Background visual layer: mouse-following glow + bokeh parallax.
 * Each bokeh orb has a unique depth factor so it drifts at a different
 * speed relative to the cursor, creating a layered 3-D feel.
 */

// depth: how strongly each orb reacts to the mouse (higher = more movement)
// Reduced from 14 to 6 orbs, larger, slower, lower opacity
const BOKEH_CONFIG = [
  { cls: 'bokeh-1',  depth: 0.012 },
  { cls: 'bokeh-2',  depth: 0.018 },
  { cls: 'bokeh-3',  depth: 0.022 },
  { cls: 'bokeh-4',  depth: 0.010 },
  { cls: 'bokeh-5',  depth: 0.016 },
  { cls: 'bokeh-6',  depth: 0.008 },
];

export default function Background() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const curRef   = useRef({ x: 0, y: 0 });
  const rafRef   = useRef(null);

  useEffect(() => {
    /* ── Mouse-glow (existing cursor tracker) ─────────────────── */
    const mouseGlow  = document.querySelector('.mouse-glow');
    const mouseRings = document.querySelectorAll('.mouse-ring');

    const setPointerGlow = (x, y) => {
      if (!mouseGlow) return;
      mouseGlow.style.left = `${x}px`;
      mouseGlow.style.top  = `${y}px`;
      mouseRings.forEach((ring, i) => {
        ring.style.left = `${x + (i + 1) * 24}px`;
        ring.style.top  = `${y - (i + 1) * 20}px`;
      });
    };

    setPointerGlow(window.innerWidth / 2, window.innerHeight / 2);

    /* ── Bokeh parallax setup ─────────────────────────────────── */
    const bokehEls = BOKEH_CONFIG.map(({ cls, depth }) => ({
      el: document.querySelector(`.${cls}`),
      depth,
    }));

    mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    curRef.current   = { ...mouseRef.current };

    const lerp = (a, b, t) => a + (b - a) * t;
    const reduceMotion = prefersReducedMotion();

    const tick = () => {
      curRef.current.x = lerp(curRef.current.x, mouseRef.current.x, 0.06);
      curRef.current.y = lerp(curRef.current.y, mouseRef.current.y, 0.06);

      const cx = curRef.current.x - window.innerWidth  / 2;
      const cy = curRef.current.y - window.innerHeight / 2;

      bokehEls.forEach(({ el, depth }) => {
        if (!el) return;
        const dx = cx * depth * 1.2;
        const dy = cy * depth * 1.2;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      if (
        Math.abs(curRef.current.x - mouseRef.current.x) < 0.5 &&
        Math.abs(curRef.current.y - mouseRef.current.y) < 0.5
      ) {
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion || rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    startLoop();

    /* ── Event listeners ─────────────────────────────────────── */
    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setPointerGlow(e.clientX, e.clientY);
      startLoop();
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (!t) return;
      mouseRef.current = { x: t.clientX, y: t.clientY };
      setPointerGlow(t.clientX, t.clientY);
      startLoop();
    };
    const onResize = () => {
      mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      setPointerGlow(mouseRef.current.x, mouseRef.current.y);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('resize',    onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize',    onResize);
    };
  }, []);

  return (
    <>
      {/* Mouse glow tracker */}
      <div className="background-layer" aria-hidden="true">
        <div className="mouse-glow"></div>
        <div className="mouse-ring ring-one"></div>
        <div className="mouse-ring ring-two"></div>
      </div>

      {/* Bokeh parallax layer - 6 orbs only */}
      <div className="bokeh-layer" aria-hidden="true">
        <div className="bokeh bokeh-1"></div>
        <div className="bokeh bokeh-2"></div>
        <div className="bokeh bokeh-3"></div>
        <div className="bokeh bokeh-4"></div>
        <div className="bokeh bokeh-5"></div>
        <div className="bokeh bokeh-6"></div>
      </div>
    </>
  );
}


```

# src/components/Contact.jsx

```jsx
import { useState, useRef, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import { CONTACT_INFO } from '../constants/contact';

/**
 * Contact section with Netlify form.
 * Preserves data-netlify, netlify-honeypot, form-name hidden input,
 * and original form status feedback logic.
 */
export default function Contact() {
  const [status, setStatus] = useState({ msg: '', type: '' });
  const [submitting, setSubmitting] = useState(false);
  const [btnText, setBtnText] = useState(null); // null = default
  const resetTimeoutRef = useRef(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const contactRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setBtnText('Sending...');

    const formData = new FormData(e.target);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      if (!response.ok) throw new Error('Form submission failed');
      setStatus({ msg: 'Thank you! Your message has been sent successfully.', type: 'success' });
      e.target.reset();
    } catch {
      setStatus({
        msg: 'Oops! Something went wrong. Please try again or contact me directly.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
      setBtnText(null);
      // Clear any existing timeout before setting a new one
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
      resetTimeoutRef.current = setTimeout(() => {
        setStatus({ msg: '', type: '' });
      }, 5000);
    }
  };

  const contactItems = [
    {
      icon: 'fab fa-whatsapp',
      text: CONTACT_INFO.phoneDisplay,
      href: CONTACT_INFO.whatsapp,
      external: true,
    },
    {
      icon: 'fas fa-phone',
      text: CONTACT_INFO.phoneDisplay,
      href: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: 'far fa-envelope',
      text: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: 'fab fa-linkedin-in',
      text: 'linkedin.com/in/youssef-errachid',
      href: CONTACT_INFO.linkedin,
      external: true,
    },
    {
      icon: 'fab fa-github',
      text: 'github.com/Youssef-Errachid',
      href: CONTACT_INFO.github,
      external: true,
    },
    {
      icon: 'fas fa-location-dot',
      text: 'Khenifra, Morocco',
      href: null,
    },
  ];

  const availabilityItems = [
    'Monday – Friday: 9h – 18h',
    'Saturday: 10h – 14h',
    'Response time: within 24h',
  ];

  return (
    <section id="contact" tabIndex={-1} ref={contactRef}>
      {/* Centered Header */}
      <div className="contact-header" data-reveal>
        <p className="contact-label">
          07. What&apos;s Next?
        </p>
        <h2 className="contact-title">Need more information?</h2>
      </div>

      {/* Two-column Grid */}
      <div className="contact-grid" data-reveal>
        {/* LEFT COLUMN - Info */}
        <div className="contact-info">
          {/* Send me a message */}
          <div className="contact-info-block">
            <h3 className="contact-info-heading">
              Send me a message
              <i className="fa-regular fa-envelope-open" aria-hidden="true"></i>
            </h3>
            <p className="contact-info-text">
              For any question, project or collaboration, feel free to reach out using the form, or contact me directly.
            </p>
            <p className="contact-info-note">
              For quick replies, WhatsApp is the fastest way to reach me.
            </p>
          </div>

          {/* Contact List */}
          <div className="contact-info-block">
            <ul className="contact-list">
              {contactItems.map((item, index) => (
                <li key={index} className="contact-list-item">
                  <i className={item.icon} aria-hidden="true"></i>
                  <span className="contact-list-text">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability */}
          <div className="contact-info-block">
            <h3 className="contact-info-heading">Availability</h3>
            <ul className="contact-availability">
              {availabilityItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN - Form */}
        <div className="contact-form-wrapper" data-reveal>
          <form
            id="contact-form"
            className="contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            action="/"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don&apos;t fill this out:
                <input name="bot-field" />
              </label>
            </p>

            <div className="form-group">
              <label htmlFor="firstName" className="form-label">
                First name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter your first name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">
                Last name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter your last name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Enter your message"
                required
                className="form-input form-textarea"
              />
            </div>

            <button
              type="submit"
              className="btn btn-fill submit-btn"
              disabled={submitting}
            >
              {btnText || 'Send'}
            </button>

            {status.msg && (
              <div className={`form-status ${status.type}`} id="form-status" data-reveal>
                {status.msg}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
```

# src/components/Experience.jsx

```jsx
import { useRef } from 'react';
import { useGSAP } from '../animations/gsap';
import { useReveal } from '../hooks/useReveal';
import { gsap, prefersReducedMotion } from '../animations/gsap';

/**
 * Experience Timeline section — modern design with GSAP scroll animations.
 */
export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const itemsRef = useRef([]);
  const headingRef = useReveal({ selector: '[data-reveal]', stagger: 0 });

  // Experience data
  const experiences = [
    {
      icon: 'fas fa-briefcase',
      date: 'Oct 2026 — Jan 2027',
      title: 'Software Developer Intern',
      org: 'SNRT, Rabat',
      desc: 'Building an intelligent RAG search system over documents (PDF, DOCX, CSV, XML) and audio with my teammate Ayoub Sofi. The pipeline uses Apache Tika with OCR and ffmpeg + faster-whisper for extraction, MongoDB for storage, Apache Solr for BM25 and vector indexing, and a FastAPI + React frontend with a local LLM via Ollama, all containerized with Docker.',
      tags: ['RAG', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Docker'],
      current: true,
    },
    {
      icon: 'fas fa-university',
      date: 'Jan 2026 — Sep 2026',
      title: 'Full-Stack Java & React Bootcamp',
      org: 'École Numérique Ahmed Al Hansali (ENAA), Beni Mellal',
      desc: 'Completed an intensive 9-month program covering Java/OOP, Java EE (Servlets, JPA, Thymeleaf), Spring Boot REST APIs, Spring Security + JWT, Docker and CI/CD (Jenkins, GitHub Actions), React (hooks, Router, Redux Toolkit, testing), and microservices with Spring Cloud. Included a first look at LLMs, RAG, and AI agents.',
      tags: ['Java', 'Spring Boot', 'React', 'Spring Cloud', 'Docker', 'CI/CD', 'LLMs/RAG'],
      current: false,
    },
    {
      icon: 'fas fa-laptop-code',
      date: '2023 — Present',
      title: 'Full-Stack Developer in Growth',
      org: 'Self-taught builder of modern web and backend solutions',
      desc: "I'm focused on building secure, modern applications with Java, Spring Boot, React, and REST APIs. My work centers on turning real-world ideas into practical projects with strong architecture, clean code, and a problem-solving mindset.",
      tags: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Clean Architecture'],
      current: false,
    },
    {
      icon: 'fas fa-graduation-cap',
      date: '2020 — 2021',
      title: 'Baccalauréat Sciences de la Vie et de la Terre',
      org: 'Lycée Moulay Rachid, Aguelmous',
      desc: 'Completed a scientific baccalaureate that sharpened my analytical thinking, discipline, and ability to approach challenges with a methodical mindset.',
      tags: ['Science', 'Mathematics', 'Analytical Thinking'],
      current: false,
    },
  ];

  // GSAP ScrollTrigger animations
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          scrub: 0.5,
        },
      });

      // Animate the vertical line drawing
      tl.fromTo(
        timelineRef.current,
        { '--line-height': '0%' },
        { '--line-height': '100%', duration: 1, ease: 'none' },
        0
      );

      // Staggered reveal of timeline items
      gsap.fromTo(
        itemsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate icons with a subtle pulse
      itemsRef.current.forEach((item, index) => {
        const icon = item.querySelector('.timeline-icon-modern');
        if (icon) {
          gsap.fromTo(
            icon,
            { scale: 0, rotation: -180 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.6,
              ease: 'back.out(1.7)',
              delay: index * 0.15 + 0.2,
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="experience" tabIndex={-1} ref={sectionRef}>
      <h2 className="section-heading" ref={headingRef} data-reveal>My Journey</h2>
      <div className="timeline-modern" ref={timelineRef}>
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="timeline-item-modern"
            ref={(el) => (itemsRef.current[index] = el)}
            data-current={exp.current}
          >
            <div className="timeline-marker">
              <div className="timeline-icon-modern">
                <i className={exp.icon} aria-hidden="true" />
              </div>
              {exp.current && <span className="current-badge">Current</span>}
            </div>
            <div className="timeline-card">
              <div className="timeline-card-header">
                <span className="timeline-date">{exp.date}</span>
                <h3 className="timeline-title">{exp.title}</h3>
                <p className="timeline-org">{exp.org}</p>
              </div>
              <p className="timeline-desc">{exp.desc}</p>
              <div className="timeline-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="timeline-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

```

# src/components/Footer.css

```css
/* ── Footer (scoped: site-footer__...) ─────────────────────────────── */

.site-footer {
  background: var(--bg-primary);
  padding: 0 0 32px;
  margin-top: auto;
  position: relative;
  z-index: 10;
}

/* Inner container — same max-width & side padding as other sections */
.site-footer__inner {
  /* .container from index.css: max-width 1000px, padding 0 24px */
}

/* Grid: 3 columns on desktop, 2 on tablet, 1 on mobile */
.site-footer__grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  column-gap: clamp(32px, 5vw, 80px);
  row-gap: 40px;
  margin-top: clamp(40px, 6vw, 64px); /* space under halftone band */
  align-items: start;
  justify-items: start; /* force left alignment in every cell */
}

/* Every column uses the same base */
.site-footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* pin children to left */
  min-width: 0;
}

/* Brand column — first element aligns with headings in other columns */
.site-footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

/* Logo — same style as navbar logo */
.site-footer__logo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  margin-bottom: 20px; /* matches heading margin-bottom */
  line-height: 1;
  transition: var(--transition);
}
.site-footer__logo:hover { opacity: 0.8; }
.site-footer__logo:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 4px;
}

.site-footer__logo-bracket,
.site-footer__logo-slash {
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 400;
  color: var(--accent);
  line-height: 1;
}

.site-footer__logo-text {
  font-family: var(--font-main);
  font-size: 22px;
  font-weight: 700;
  color: var(--text-light);
  line-height: 1;
}

/* Tagline: two lines, balanced, max-width ~32ch, left-aligned */
.site-footer__tagline {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0 0 10px;
  align-items: flex-start;
}

.site-footer__tagline-line {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.5;
  max-width: 32ch;
  text-wrap: balance;
}

.site-footer__tagline-line:first-child {
  font-weight: 500;
  color: var(--text-light);
}

.site-footer__location {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.5;
}

/* Column headings — same top baseline as logo */
.site-footer__heading {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 20px; /* matches logo margin-bottom */
  line-height: 1.4;
}

/* Lists — left-aligned, no bullets */
.site-footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  align-items: flex-start; /* pin <li> to left */
}

/* Nav links */
.site-footer__link {
  display: inline-block;
  font-family: var(--font-main);
  font-size: 15px;
  color: var(--text-muted);
  text-decoration: none;
  transition: var(--transition);
  position: relative;
  padding: 2px 0;
}
.site-footer__link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width 0.25s ease;
}
.site-footer__link:hover,
.site-footer__link:focus-visible {
  color: var(--accent);
}
.site-footer__link:hover::after,
.site-footer__link:focus-visible::after {
  width: 100%;
}
.site-footer__link:focus-visible {
  outline: none;
}

/* Connect links — fixed 20px icon cell, then 12px gap, then label */
.site-footer__connect-list {
  /* inherits .site-footer__list styles */
}

.site-footer__connect-link {
  display: inline-grid;
  grid-template-columns: 20px auto;
  column-gap: 12px;
  align-items: center;
  font-family: var(--font-main);
  font-size: 15px;
  color: var(--text-muted);
  text-decoration: none;
  transition: var(--transition);
  padding: 4px 0;
  width: 100%;
}
.site-footer__connect-link i {
  font-size: 18px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: var(--transition);
  flex-shrink: 0;
}
.site-footer__connect-link:hover,
.site-footer__connect-link:focus-visible {
  color: var(--accent);
}
.site-footer__connect-link:hover i,
.site-footer__connect-link:focus-visible i {
  color: var(--accent);
  transform: translateX(2px);
}
.site-footer__connect-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 4px;
}

/* Bottom bar — flex, space-between */
.site-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  flex-wrap: wrap;
}

.site-footer__copyright {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.5;
}

.site-footer__bottom-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.site-footer__built {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.5;
}

.site-footer__back-to-top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(100, 255, 218, 0.2);
  background: var(--bg-secondary);
  color: var(--text-muted);
  font-size: 16px;
  cursor: pointer;
  transition: var(--transition);
}
.site-footer__back-to-top:hover,
.site-footer__back-to-top:focus-visible {
  background: var(--accent);
  color: var(--bg-primary);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(100, 255, 218, 0.3);
}
.site-footer__back-to-top:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ── Responsive ──────────────────────────────────────────────────── */

@media (max-width: 900px) {
  .site-footer {
    padding: 0 0 28px;
  }
  .site-footer__grid {
    grid-template-columns: 1fr 1fr;
    column-gap: clamp(24px, 4vw, 48px);
    row-gap: 40px;
    margin-top: clamp(36px, 5vw, 56px);
  }
  /* Brand spans full width on first row */
  .site-footer__brand {
    grid-column: span 2;
  }
  .site-footer__bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

@media (max-width: 640px) {
  .site-footer {
    padding: 0 0 24px;
  }
  .site-footer__grid {
    grid-template-columns: 1fr;
    gap: 32px;
    margin-top: clamp(32px, 5vw, 48px);
  }
  .site-footer__brand {
    grid-column: auto;
  }
  .site-footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-top: 32px;
    padding-top: 20px;
  }
  .site-footer__bottom-right {
    width: 100%;
    justify-content: flex-start;
    gap: 12px;
  }
  .site-footer__back-to-top {
    width: 100%;
    border-radius: 8px;
    justify-content: center;
  }
}

/* ── Side rails: hide when footer is in view (desktop only) ──────── */

@media (min-width: 1025px) {
  body.footer-visible .social-rail,
  body.footer-visible .email-rail {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }
  body.footer-visible .social-rail::after,
  body.footer-visible .email-rail::after {
    opacity: 0;
  }
}
```

# src/components/Footer.jsx

```jsx
import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { NAV_LINKS } from '../constants/navigation';
import HalftoneDivider from './HalftoneDivider';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scroll';
import './Footer.css';

/**
 * Professional footer — three columns: Brand, Navigate, Connect.
 * Responsive: 3 cols >900px, 2 cols 640–900px, 1 col <640px.
 * All content LEFT-aligned; connect icons in fixed 20px cells.
 */

const CONNECT_ITEMS = [
  { label: 'GitHub', href: SITE.links.github, icon: 'fab fa-github', external: true },
  { label: 'LinkedIn', href: SITE.links.linkedin, icon: 'fab fa-linkedin-in', external: true },
  { label: 'HackerRank', href: SITE.links.hackerrank, icon: 'fab fa-hackerrank', external: true },
  { label: 'Stack Overflow', href: SITE.links.stackoverflow, icon: 'fab fa-stack-overflow', external: true },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'fas fa-envelope', external: false },
  { label: 'Resume', href: SITE.resumeUrl, icon: 'fas fa-file-alt', external: true },
];

export default function Footer() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const footerRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" ref={footerRef}>
      <HalftoneDivider />
      <div className="site-footer__inner container">
        <div className="site-footer__grid">
          {/* Brand column */}
          <div className="site-footer__brand" data-reveal>
            <a
              href="#hero"
              className="site-footer__logo"
              aria-label={`${SITE.name} - Home`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
            >
              <span className="site-footer__logo-bracket">&lt;</span>
              <span className="site-footer__logo-text">{SITE.name}</span>
              <span className="site-footer__logo-slash">/&gt;</span>
            </a>
            <p className="site-footer__tagline">
              <span className="site-footer__tagline-line">Full-Stack Developer</span>
              <span className="site-footer__tagline-line">Java · Spring Boot · React</span>
            </p>
            <p className="site-footer__location">Based in {SITE.location}</p>
          </div>

          {/* Navigate column */}
          <nav className="site-footer__col" aria-label="Footer navigation" data-reveal>
            <h3 className="site-footer__heading">Navigate</h3>
            <ul className="site-footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                  >
                    {link.footerLabel ?? link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect column */}
          <div className="site-footer__col" data-reveal>
            <h3 className="site-footer__heading">Connect</h3>
            <ul className="site-footer__list site-footer__connect-list">
              {CONNECT_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="site-footer__connect-link"
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                  >
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom" data-reveal>
          <p className="site-footer__copyright">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="site-footer__bottom-right">
            <span className="site-footer__built">Built with React &amp; Vite</span>
            <button
              type="button"
              className="site-footer__back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <i className="fas fa-arrow-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

# src/components/HalftoneDivider.css

```css
/* ── Halftone Divider ────────────────────────────────────────────── */
/* Full-width decorative band at the top of the footer.
 * 7 rows of dots that grow then shrink, over a vertical gradient.
 * Pure CSS, no images, no JS. */

.halftone-divider {
  position: relative;
  width: 100%;
  /* Height = 7 rows * --cell */
  --cell: 23px;
  height: calc(7 * var(--cell));
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  /* Vertical gradient: page bg (--bg-primary) at top → lighter navy (--bg-secondary) at middle rows → footer bg (--bg-primary) at bottom.
     This creates a seamless blend with no hard edge at top or bottom. */
  background: linear-gradient(
    180deg,
    var(--bg-primary) 0%,
    var(--bg-secondary) 40%,
    var(--bg-secondary) 60%,
    var(--bg-primary) 100%
  );
  /* Ensure it sits at the very top of the footer, full-bleed */
  margin: 0;
  padding: 0;
  /* z-index below side rails so they don't overlap awkwardly */
  z-index: 5;
}

/* Each row: radial gradient dots in a grid */
.halftone-row {
  position: absolute;
  inset: 0;
  /* Row height = 1/7 of total */
  height: calc(100% / 7);
  /* Centered grid that fills any screen width */
  background-image: radial-gradient(
    circle closest-side,
    var(--accent) 0,
    var(--accent) calc(var(--r) * var(--cell)),
    transparent calc(var(--r) * var(--cell) + 0.6px)
  );
  background-size: var(--cell) var(--cell);
  background-position: center;
  background-repeat: repeat;
  /* Fade out at left/right edges */
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  /* Opacity per row (set via inline style --o) */
  opacity: var(--o, 0.16);
}

/* Stack rows vertically */
.halftone-row:nth-child(1) { top: 0; }
.halftone-row:nth-child(2) { top: calc(100% / 7); }
.halftone-row:nth-child(3) { top: calc(2 * 100% / 7); }
.halftone-row:nth-child(4) { top: calc(3 * 100% / 7); }
.halftone-row:nth-child(5) { top: calc(4 * 100% / 7); }
.halftone-row:nth-child(6) { top: calc(5 * 100% / 7); }
.halftone-row:nth-child(7) { top: calc(6 * 100% / 7); }



/* ── Responsive ──────────────────────────────────────────────────── */

@media (max-width: 900px) {
  .halftone-divider {
    --cell: 18px;
  }
}

@media (max-width: 640px) {
  .halftone-divider {
    --cell: 14px;
  }
}

/* ── Reduced Motion ──────────────────────────────────────────────── */

@media (prefers-reduced-motion: reduce) {
  .halftone-divider,
  .halftone-row,
  .halftone-glow {
    animation: none !important;
    transition: none !important;
  }
}

/* Optional subtle shimmer animation (only if prefers-reduced-motion: no-preference) */
@media (prefers-reduced-motion: no-preference) {
  @keyframes halftone-shimmer {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.85; }
  }

  .halftone-glow {
    animation: halftone-shimmer 8s ease-in-out infinite;
  }
}

/* Ensure side rails sit above the halftone band on desktop */
@media (min-width: 1025px) {
  .social-rail,
  .email-rail {
    z-index: 15;
  }
}
```

# src/components/HalftoneDivider.jsx

```jsx
import './HalftoneDivider.css';

/**
 * Halftone Divider — full-width decorative band of dots that grow then shrink.
 * Pure CSS, no images, no JS. Renders as first child of footer (full-bleed).
 */
export default function HalftoneDivider() {
  return (
    <div
      className="halftone-divider"
      aria-hidden="true"
    >
      {/* 7 rows with increasing then decreasing dot sizes */}
      <div className="halftone-row" style={{ '--r': '0.04', '--o': '0.10' }} />
      <div className="halftone-row" style={{ '--r': '0.17', '--o': '0.16' }} />
      <div className="halftone-row" style={{ '--r': '0.35', '--o': '0.20' }} />
      <div className="halftone-row" style={{ '--r': '0.46', '--o': '0.22' }} />
      <div className="halftone-row" style={{ '--r': '0.35', '--o': '0.20' }} />
      <div className="halftone-row" style={{ '--r': '0.20', '--o': '0.16' }} />
      <div className="halftone-row" style={{ '--r': '0.06', '--o': '0.10' }} />

    </div>
  );
}
```

# src/components/Header.css

```css
/* Fixed Two-Row Header */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1100;
  background: rgba(10, 25, 47, 0.9);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: var(--transition);
}

.site-header--scrolled {
  box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
}

/* ===== TOP ROW ===== */
.header-top {
  background: var(--bg-secondary);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.header-top-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  gap: 2rem;
}

/* Brand: Avatar + Logo */
.header-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* GitHub Avatar Wrapper */
.header-avatar-wrapper {
  flex-shrink: 0;
}

.header-avatar-ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent) 0%, #00d4aa 100%);
  padding: 2px;
  transition: var(--transition);
  box-shadow:
    0 0 0 1px rgba(100, 255, 218, 0.3),
    0 4px 16px rgba(100, 255, 218, 0.15);
  animation: avatar-ring-pulse 3s ease-in-out infinite;
}

@keyframes avatar-ring-pulse {
  0%, 100% {
    box-shadow:
      0 0 0 1px rgba(100, 255, 218, 0.3),
      0 4px 16px rgba(100, 255, 218, 0.15);
  }
  50% {
    box-shadow:
      0 0 0 1px rgba(100, 255, 218, 0.5),
      0 4px 16px rgba(100, 255, 218, 0.25),
      0 0 16px rgba(100, 255, 218, 0.3);
  }
}

.header-avatar-wrapper:hover .header-avatar-ring {
  transform: scale(1.05);
}

.header-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-tertiary);
  border: 2px solid var(--bg-primary);
  transition: var(--transition);
}

.header-avatar-wrapper:hover .header-avatar {
  border-color: var(--accent);
}

/* Open to Work Badge - with text */
.open-to-work-badge {
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  background: var(--accent);
  color: var(--bg-primary);
  border-radius: 100px;
  font-family: var(--font-mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.05em;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(100, 255, 218, 0.4);
  animation: badge-pulse 2s ease-in-out infinite;
}

@keyframes badge-pulse {
  0%, 100% {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 0.8;
    transform: translateX(-50%) scale(0.95);
  }
}

.open-to-work-text {
  display: block;
}

/* Logo with GSAP Scramble Animation - aligned brackets */
.header-logo {
  display: inline-flex;
  align-items: baseline;
  gap: 0;
  color: var(--accent);
  text-decoration: none;
  transition: var(--transition);
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
  /* Ensure all parts same size on same baseline */
  font-family: var(--font-mono);
  font-size: 1.375rem; /* 22px */
  font-weight: 700;
  line-height: 1;
}

.header-logo:hover {
  color: var(--text-light);
  background: var(--accent-tint);
}

.header-logo:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.header-logo .logo-bracket,
.header-logo .logo-slash,
.header-logo .logo-text {
  color: inherit;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  transition: var(--transition);
}

.header-logo:hover .logo-bracket,
.header-logo:hover .logo-slash {
  color: var(--text-light);
}

.header-logo:hover .logo-text {
  color: var(--accent);
}

/* Logo content wrapper for name + subtitle */
.logo-content {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-subtitle {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--text-dark);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 2px;
  transition: color 0.3s ease;
}

.header-logo:hover .logo-subtitle {
  color: var(--accent);
}

/* Contact Info + Resume */
.header-contact {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 1;
  min-width: 0;
}

.header-contact__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  color: var(--text-dark);
  text-decoration: none;
  transition: var(--transition);
  white-space: nowrap;
}

.header-contact__item:hover {
  color: var(--accent);
}

.header-contact__item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

.header-contact__label {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-dark);
}

.header-contact__value {
  font-family: var(--font-main);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-light);
}

.header-contact__item:hover .header-contact__label,
.header-contact__item:hover .header-contact__value {
  color: var(--accent);
}

/* Divider */
.header-divider {
  width: 1px;
  height: 24px;
  background: rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

/* CTA Button in Header Top */
.header-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  height: 40px;
  white-space: nowrap;
  border-radius: 4px;
  flex-shrink: 0;
}

.header-cta svg {
  flex-shrink: 0;
}

/* ===== BOTTOM ROW ===== */
.header-bottom {
  background: var(--bg-primary);
}

.header-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 2rem;
}

/* Navigation Links */
.primary-nav {
  flex: 1;
  display: flex;
  justify-content: center;
}

.primary-nav__list {
  display: flex;
  align-items: center;
  gap: 32px;
  margin: 0;
  padding: 0;
}

.primary-nav__item {
  list-style: none;
}

.primary-nav__link {
  display: flex;
  align-items: center;
  padding: 8px 0;
  font-family: var(--font-mono);
  font-size: 15px;
  color: var(--text-light);
  text-decoration: none;
  position: relative;
  transition: var(--transition);
}

.primary-nav__link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.primary-nav__link:hover,
.primary-nav__link:focus-visible {
  color: var(--accent);
}

.primary-nav__link:hover::after,
.primary-nav__link:focus-visible::after,
.primary-nav__link--active::after {
  transform: scaleX(1);
}

.primary-nav__link--active {
  color: var(--accent);
}

.primary-nav__link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

/* Social Icons in Bottom Row */
.header-socials {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.social-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  transition: var(--transition);
}

.social-circle:hover {
  color: var(--bg-primary);
  transform: translateY(-2px);
}

/* Header social brand-specific hover colors */
.header-socials a:nth-child(1):hover { /* LinkedIn */
  background: #0A66C2;
  border-color: #0A66C2;
  box-shadow: 0 8px 24px rgba(10, 102, 194, 0.4);
}
.header-socials a:nth-child(2):hover { /* GitHub */
  background: #24292F;
  border-color: #24292F;
  box-shadow: 0 8px 24px rgba(36, 41, 47, 0.4);
}
.header-socials a:nth-child(3):hover { /* Docker Hub */
  background: #0db7ed;
  border-color: #0db7ed;
  box-shadow: 0 8px 24px rgba(13, 183, 237, 0.4);
}
.header-socials a:nth-child(4):hover { /* Discord */
  background: #5865F2;
  border-color: #5865F2;
  box-shadow: 0 8px 24px rgba(88, 101, 242, 0.4);
}
.header-socials a:nth-child(5):hover { /* WhatsApp */
  background: #25D366;
  border-color: #25D366;
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
}

.social-circle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Mobile Menu Toggle */
.menu-toggle {
  display: none;
  background: none;
  border: none;
  padding: 8px;
  color: var(--accent);
  cursor: pointer;
  border-radius: 4px;
  transition: var(--transition);
}

.menu-toggle:hover {
  background: var(--accent-tint);
  color: var(--text-light);
}

.menu-toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ===== MOBILE ===== */
@media (max-width: 900px) {
  .header-top-inner {
    height: 56px;
    padding: 0 16px;
  }

  .header-brand {
    gap: 8px;
  }

  .header-avatar-ring {
    width: 36px;
    height: 36px;
  }

  .open-to-work-badge {
    bottom: -12px;
    font-size: 7px;
    padding: 1px 6px;
  }

  .header-logo {
    font-size: 1.125rem; /* 18px */
  }

  .logo-subtitle {
    font-size: 8px;
  }

  .header-contact__label {
    display: none;
  }

  .header-contact__item {
    flex-direction: row;
    gap: 6px;
    padding: 4px 8px;
  }

  .header-contact__value {
    font-size: 12px;
  }

  .header-divider {
    height: 20px;
  }

  .header-cta span {
    display: none;
  }

  .header-cta {
    padding: 8px;
    width: 40px;
    justify-content: center;
  }

  .header-bottom-inner {
    height: 60px;
    padding: 0 16px;
  }

  .primary-nav {
    position: fixed;
    top: 120px; /* top row (56px) + bottom row (60px) + small gap */
    left: 0;
    right: 0;
    background: rgba(10, 25, 47, 0.98);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding: 24px;
    box-shadow: 0 20px 40px -20px rgba(2, 12, 27, 0.7);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s ease;
    z-index: 999;
  }

  .primary-nav.primary-nav--open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .primary-nav__list {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .primary-nav__item {
    width: 100%;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .primary-nav__item:last-child {
    border-bottom: none;
  }

  .primary-nav__link {
    width: 100%;
    padding: 16px 0;
    font-size: 16px;
  }

  .primary-nav__link::after {
    display: none;
  }

  .header-socials {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .primary-nav,
  .menu-toggle,
  .primary-nav__link,
  .header-cta,
  .header-avatar-ring,
  .header-avatar,
  .open-to-work-badge,
  .logo-bracket,
  .logo-slash,
  .logo-text,
  .logo-subtitle {
    transition: none !important;
    animation: none !important;
  }
}
```

# src/components/Header.jsx

```jsx
import { useState, useEffect, useRef } from 'react';
import { CONTACT_INFO } from '../constants/contact';
import { NAV_LINKS } from '../constants/navigation';
import { useGithub } from '../features/github/GithubProvider';
import {
  CircleArrowIcon,
  HamburgerIcon,
  WhatsAppIcon,
  GitHubIcon,
  LinkedInIcon,
  DockerIcon,
  DiscordIcon,
} from './ui/index';
import { gsap, prefersReducedMotion, useGSAP } from '../animations/gsap';
import { scrollToSection } from '../utils/scroll';
import './Header.css';

const FINAL_NAME = 'Youssef Errachid';
const CHARS = '!<>-_\\/[]{}—=+*^?#';

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: githubData } = useGithub();

  const logoTextRef = useRef(null);
  const logoBracketRef = useRef(null);
  const logoSlashRef = useRef(null);
  const scrambleRef = useRef(null);
  const headerRef = useRef(null);

  const scrambleText = (element, targetText, duration = 1000) => {
    let startTime = Date.now();
    clearInterval(scrambleRef.current);
    scrambleRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      element.innerText = targetText
        .split('')
        .map((letter, index) => {
          if (letter === ' ') return ' ';
          if (index < targetText.length * progress) return letter;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      if (progress >= 1) {
        clearInterval(scrambleRef.current);
        element.innerText = targetText;
      }
    }, 30);
  };

  // GSAP logo intro animation using useGSAP for proper cleanup
  useGSAP(
    () => {
      if (!logoTextRef.current) return;

      const logoText = logoTextRef.current;
      const logoBracket = logoBracketRef.current;
      const logoSlash = logoSlashRef.current;

      if (prefersReducedMotion()) {
        logoText.textContent = FINAL_NAME;
        return;
      }

      logoText.style.width = 'auto';
      logoText.style.opacity = '1';
      logoText.textContent = '\u00A0'.repeat(FINAL_NAME.length);

      const centerOffset = logoText.offsetWidth / 2;
      gsap.set(logoBracket, { x: centerOffset, opacity: 0 });
      gsap.set(logoSlash, { x: -centerOffset, opacity: 0 });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to([logoBracket, logoSlash], { x: 0, opacity: 1, duration: 1, ease: 'expo.out' });

      const introTimeoutId = setTimeout(() => scrambleText(logoText, FINAL_NAME, 1200), 300);

      return () => {
        clearTimeout(introTimeoutId);
        clearInterval(scrambleRef.current);
        tl.kill();
      };
    },
    { scope: headerRef }
  );

  // Logo hover: scramble + GSAP bracket wiggle
  const handleLogoEnter = () => {
    if (prefersReducedMotion()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--text-light)', scale: 1.1, x: -4, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--text-light)', scale: 1.1, x: 4, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--accent)', duration: 0.3 });
    scrambleText(logoTextRef.current, FINAL_NAME, 500);
  };

  const handleLogoLeave = () => {
    if (prefersReducedMotion()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--text-light)', duration: 0.3 });
    clearInterval(scrambleRef.current);
    logoTextRef.current.innerText = FINAL_NAME;
  };

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // Fallback avatar in case GitHub data fails to load
  const fallbackAvatar = 'https://avatars.githubusercontent.com/u/210685089?v=4';
  const avatarUrl = githubData?.profile?.avatar || fallbackAvatar;
  const githubUrl = githubData?.profile?.url || 'https://github.com/Youssef-Errachid';

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Top Row: Avatar + Logo + Contact Info + Resume */}
      <div className="header-top">
        <div className="header-top-inner container">
          {/* Brand: Avatar + Logo */}
          <div className="header-brand">
            {avatarUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="header-avatar-wrapper"
                aria-label={`View ${githubData?.profile?.name || 'Youssef Errachid'}'s GitHub profile`}
              >
                <div className="header-avatar-ring">
                  <img
                    src={avatarUrl}
                    alt=""
                    className="header-avatar"
                    onError={(e) => {
                      if (!e.target.dataset.fallback) {
                        e.target.dataset.fallback = '1';
                        e.target.src = 'https://avatars.githubusercontent.com/u/210685089?v=4';
                      }
                    }}
                  />
                  <span className="open-to-work-badge">
                    <span className="open-to-work-text">OPEN TO WORK</span>
                  </span>
                </div>
              </a>
            )}

            <a
              href="#hero"
              className="header-logo"
              aria-label="Youssef Errachid - Home"
              onMouseEnter={handleLogoEnter}
              onMouseLeave={handleLogoLeave}
            >
              <span className="logo-bracket" ref={logoBracketRef}>&lt;</span>
              <div className="logo-content">
                <span className="logo-text" ref={logoTextRef}>Youssef Errachid</span>
                <span className="logo-subtitle">Full-Stack Developer</span>
              </div>
              <span className="logo-slash" ref={logoSlashRef}>/&gt;</span>
            </a>
          </div>

          {/* Contact Info + Resume */}
          <div className="header-contact">
            <a href={`mailto:${CONTACT_INFO.email}`} className="header-contact__item">
              <span className="header-contact__label">Email</span>
              <span className="header-contact__value">{CONTACT_INFO.email}</span>
            </a>

            <span className="header-divider" aria-hidden="true" />

            <a href={`tel:${CONTACT_INFO.phone}`} className="header-contact__item">
              <span className="header-contact__label">Phone</span>
              <span className="header-contact__value">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href="/files/Youssef-Errachid-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary header-cta"
            >
              <CircleArrowIcon />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Row: Navigation + Social Icons */}
      <div className="header-bottom">
        <div className="header-bottom-inner container">
          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? 'primary-nav--open' : ''}`}
            aria-label="Main Navigation"
          >
            <ul className="primary-nav__list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href} className="primary-nav__item">
                    <a
                      href={link.href}
                      className={`primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                        handleLinkClick();
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-socials">
            <a
              href={CONTACT_INFO.linkedin}
              className="social-circle"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </a>
            <a
              href={CONTACT_INFO.github}
              className="social-circle"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </a>
            <a
              href={CONTACT_INFO.dockerhub}
              className="social-circle"
              aria-label="Docker Hub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DockerIcon />
            </a>
            <a
              href={CONTACT_INFO.discord}
              className="social-circle"
              aria-label="Discord"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DiscordIcon />
            </a>
            <a
              href={CONTACT_INFO.whatsapp}
              className="social-circle"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <HamburgerIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
```

# src/components/Hero.jsx

```jsx
import { useTypewriter, PHRASES } from "../hooks/useTypewriter";
import { LastPush } from "../features/github/components";
import { useReveal } from "../hooks/useReveal";
import { useScrollHint } from "../hooks/useScrollHint";
import { useGithub } from "../features/github/GithubProvider";
import { useRef, useState } from "react";
import { scrollToSection } from "../utils/scroll";

/**
 * Hero section with typewriter effect, profile image, and CTA buttons.
 */
export default function Hero() {
  const typewriterText = useTypewriter();
  const heroContentRef = useReveal({ selector: '[data-reveal]', stagger: 0.1 });
  const heroImageRef = useReveal({ selector: '[data-reveal]', stagger: 0 });
  const heroSectionRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const { data: githubData } = useGithub();

  // Scroll hint animates the main container; needs Hero section ref for bounds
  useScrollHint({ heroRef: heroSectionRef });

  return (
    <section id="hero" tabIndex={-1} ref={heroSectionRef}>
      <div className="container hero-grid">
        <div className="hero-content" ref={heroContentRef}>
          <p className="hero-eyebrow" data-reveal>Hi, my name is</p>
          <h1 className="hero-title" data-reveal>Youssef Errachid.</h1>
          <h2 className="hero-subtitle" data-reveal>
            <span className="sr-only">{PHRASES.join(' ')}</span>
            <span id="typewriter" aria-hidden="true">{typewriterText}</span>
            <span className="typewriter-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc" data-reveal>
            I&apos;m a self-driven Full-Stack Developer specializing in building
            (and occasionally designing) exceptional digital experiences.
            Currently a Software Developer Intern at SNRT in Rabat, building an
            AI-powered (RAG) search system over documents and audio.
          </p>
          <div className="hero-cta" data-reveal>
            <a
              href="#projects"
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              Check out my work!
            </a>
            <a
              href="#contact"
              className="btn btn-fill"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              Get in Touch
              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
          </div>
          <div data-reveal>
            <LastPush data={githubData} />
          </div>
        </div>

        {!imgFailed && (
          <div className="hero-image-wrapper" ref={heroImageRef}>
            <div className="hero-image-simple" data-reveal>
              <img
                src="/images/profile.png"
                alt="Youssef Errachid"
                className="hero-img-clean"
                onError={() => setImgFailed(true)}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
```

# src/components/ScrollProgress.jsx

```jsx
import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, scheduleRefresh } from '../animations/gsap';
import { ANIMATIONS_ENABLED, SCROLL_PROGRESS_HEIGHT } from '../animations/config';

/**
 * Scroll progress bar component — fixed at top of viewport.
 * Shows reading progress as a thin line.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !barRef.current) return;

      const bar = barRef.current;

      // Set initial scale to 0
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });

      const st = ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          gsap.to(bar, {
            scaleX: self.progress,
            duration: 0.1,
            ease: 'none',
            overwrite: 'auto',
          });
        },
        onRefresh: () => {
          // Progress bar should always be accurate after refresh
        },
      });

      // Refresh on hash change (in-page anchor navigation)
      const handleHashChange = () => {
        scheduleRefresh(100);
      };
      window.addEventListener('hashchange', handleHashChange);

      return () => {
        st.kill();
        window.removeEventListener('hashchange', handleHashChange);
      };
    },
    { scope: barRef }
  );

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: SCROLL_PROGRESS_HEIGHT,
        background: 'var(--accent)',
        transformOrigin: 'left center',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}
```

# src/components/SectionErrorBoundary.jsx

```jsx
/**
 * SectionErrorBoundary — Graceful fallback for section-level errors.
 * Prevents a single broken section from crashing the entire page.
 */
import React from 'react';

export default class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[SectionErrorBoundary] Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const { fallback, children: _children } = this.props;
      if (fallback) return fallback;
      return (
        <section className="error-fallback" style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-dark)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
            Unable to load this section.
          </p>
          {import.meta.env.DEV && this.state.error && (
            <pre style={{ marginTop: '16px', color: '#ff5555', fontSize: '12px', textAlign: 'left', overflow: 'auto' }}>
              {this.state.error.toString()}
            </pre>
          )}
        </section>
      );
    }
    return this.props.children;
  }
}
```

# src/components/Skills.jsx

```jsx
import { useReveal } from "../hooks/useReveal";

/**
 * Skills section with four skill cards: Frontend, Backend, Databases, Tools.
 * Preserves all original classes and skill tags.
 */
export default function Skills() {
  const skillsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section id="skills" tabIndex={-1} ref={skillsRef}>
      <h2 className="section-heading" data-reveal>Technical Arsenal</h2>
      <div className="skills-grid">

        {/* Frontend */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-code skill-icon"></i>
          <h3>Frontend</h3>
          <div className="skill-list">
            {['HTML5','CSS3','JavaScript','TypeScript','React.js','React Router','Redux Toolkit','React Hook Form','Yup / Zod','Tailwind CSS','Bootstrap','Material UI','Lucide React','React Icons','Axios'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Backend */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-layer-group skill-icon"></i>
          <h3>Backend</h3>
          <div className="skill-list">
            {['C++','Java','Python','Spring Framework','Spring Boot','Spring Security','Spring Data JPA','JPA / Hibernate','Liquibase','MapStruct','FastAPI','REST APIs','JWT','JUnit','Mockito'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Databases */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-database skill-icon"></i>
          <h3>Databases</h3>
          <div className="skill-list">
            {['MySQL','SQL','MongoDB','H2'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-tools skill-icon"></i>
          <h3>Tools &amp; Workflow</h3>
          <div className="skill-list">
            {['Git','GitHub','Docker','Docker Compose','Swagger','Maven','IntelliJ IDEA','VS Code','Postman','Agile / Scrum','Vercel','Netlify','Render','GitHub Actions','Jenkins','Nginx','Jest','Cypress'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* AI & Search */}
        <div className="skill-card" data-reveal>
          <i className="fas fa-brain skill-icon"></i>
          <h3>AI &amp; Search</h3>
          <div className="skill-list">
            {['RAG','Ollama','LLMs / Prompt Engineering','Apache Solr','Vector Search','Whisper','Apache Tika'].map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

```

# src/components/ui/CircleArrowIcon.jsx

```jsx
export default function CircleArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8M8 12l4 4 4-4" />
    </svg>
  );
}
```

# src/components/ui/DiscordIcon.jsx

```jsx
import { FaDiscord } from 'react-icons/fa';

export default function DiscordIcon() {
  return <FaDiscord size={20} aria-hidden="true" />;
}
```

# src/components/ui/DockerIcon.jsx

```jsx
import { FaDocker } from 'react-icons/fa';

export default function DockerIcon() {
  return <FaDocker size={20} aria-hidden="true" />;
}
```

# src/components/ui/GitHubIcon.jsx

```jsx
import { FaGithub } from 'react-icons/fa';

export default function GitHubIcon() {
  return <FaGithub size={20} aria-hidden="true" />;
}
```

# src/components/ui/HamburgerIcon.jsx

```jsx
export default function HamburgerIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
```

# src/components/ui/index.js

```js
export { default as CircleArrowIcon } from './CircleArrowIcon';
export { default as HamburgerIcon } from './HamburgerIcon';
export { default as WhatsAppIcon } from './WhatsAppIcon';
export { default as GitHubIcon } from './GitHubIcon';
export { default as LinkedInIcon } from './LinkedInIcon';
export { default as DockerIcon } from './DockerIcon';
export { default as DiscordIcon } from './DiscordIcon';
```

# src/components/ui/LinkedInIcon.jsx

```jsx
import { FaLinkedinIn } from 'react-icons/fa';

export default function LinkedInIcon() {
  return <FaLinkedinIn size={20} aria-hidden="true" />;
}
```

# src/components/ui/WhatsAppIcon.jsx

```jsx
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppIcon() {
  return <FaWhatsapp size={20} aria-hidden="true" />;
}
```

# src/constants/contact.js

```js
export const CONTACT_INFO = {
  email: 'yousseferrachid91@gmail.com',
  phone: '+212780769587',
  phoneDisplay: '+212 780-769587',
  whatsapp: 'https://wa.me/212780769587',
  github: 'https://github.com/Youssef-Errachid',
  linkedin: 'https://linkedin.com/in/youssef-errachid',
  dockerhub: 'https://hub.docker.com/u/errachid',
  x: 'https://x.com/Y_Errachid',
  instagram: 'https://www.instagram.com/yousseferrachid01',
  youtube: 'https://www.youtube.com/@Y_Errachid',
  facebook: 'https://www.facebook.com/youssef.errachid.56',
  discord: 'https://discord.com/users/1212458539466096643',
};
```

# src/constants/navigation.js

```js
export const NAV_LINKS = [
  { href: '#about', label: 'About', footerLabel: 'About' },
  { href: '#experience', label: 'Experience', footerLabel: 'My Journey' },
  { href: '#skills', label: 'Skills', footerLabel: 'Technical Arsenal' },
  { href: '#projects', label: 'Work', footerLabel: 'Work' },
  { href: '#profiles', label: 'Profiles', footerLabel: 'Profiles' },
  { href: '#contact', label: 'Contact', footerLabel: 'Contact' },
];
```

# src/data/courses.manual.json

```json
{
  "platform": "ProgrammingAdvices",
  "platformUrl": "https://programmingadvices.com",
  "updatedAt": "2026-12-12",
  "completedGroups": [
    {
      "topic": "Algorithms & Problem Solving",
      "courses": [
        "Algorithms & Problem-Solving – Level 1",
        "Algorithms & Problem-Solving – Level 1 (Solutions)",
        "Algorithms & Problem Solving – Level 3",
        "Algorithms & Problem Solving – Level 4",
        "Algorithms & Problem Solving – Level 5"
      ]
    },
    {
      "topic": "Object-Oriented Programming",
      "courses": [
        "OOP as it Should Be (Concepts)",
        "OOP as it Should Be (Applications)",
        "OOP as it Should Be in C# (Concepts & Ways)"
      ]
    },
    {
      "topic": "Data Structures",
      "courses": [
        "Data Structures – Level 1"
      ]
    },
    {
      "topic": "Databases & SQL",
      "courses": [
        "Database Level 1 – SQL (Concepts and Practice)",
        "Database – SQL (Projects & Practice)"
      ]
    },
    {
      "topic": "C++ and C#",
      "courses": [
        "Introduction to Programming with C++ – Level 1",
        "Introduction to Programming Using C++ – Level 2",
        "C# – Level 1",
        "C# & Database Connectivity (ADO.NET)"
      ]
    }
  ],
  "learning": [
    "HTML Deep Dive",
    "CSS Foundations Deep Dive",
    "Introduction to RESTful API",
    "Git & GitHub for Beginners",
    "JavaScript Essentials",
    "TypeScript Fundamentals"
  ],
  "certificates": []
}
```

# src/data/hackerrank.manual.json

```json
{
  "username": "yousseferrachid1",
  "profileUrl": "https://www.hackerrank.com/profile/yousseferrachid1",
  "profile": {
    "name": "Youssef Errachid",
    "country": "Morocco",
    "level": 5,
    "avatar": "https://hrcdn.net/s3_pub/hr-avatars/a351fc16-a327-46da-ac35-b3a48ed2b09a/150x150.png"
  },
  "badges": [
    { "name": "Java", "stars": 2, "category": "Language Proficiency" },
    { "name": "Problem Solving", "stars": 5, "category": "Problem Solving" }
  ],
  "certificates": [
    { "title": "Java (Basic)", "url": "https://www.hackerrank.com/certificates/..." },
    { "title": "Problem Solving (Basic)", "url": "https://www.hackerrank.com/certificates/..." }
  ],
  "stats": {
    "level": 5,
    "country": "Morocco",
    "totalProblemsSolved": 7,
    "totalSubmissions": 17,
    "tracks": {
      "java": { "score": 58.0, "rank": 1096341, "level": 5, "solved": 7 },
      "algorithms": { "score": 0, "rank": 6019354, "level": 5 },
      "data_structures": { "score": 0, "rank": 2084709, "level": 5 },
      "sql": { "score": 0, "rank": 3313506, "level": 5 },
      "python": { "score": 0, "rank": 4779734, "level": 5 },
      "cpp": { "score": 0, "rank": 1819591, "level": 5 }
    }
  }
}
```

# src/data/network.manual.json

```json
{
  "intro": "Developers from my circle, with links to their work.",
  "developers": [
    {
      "id": "mouad-charadi",
      "name": "Mouad Charadi",
      "role": "Full-Stack Web Developer",
      "bio": "Builds full-stack products end to end with the MERN stack, Next.js and NestJS, from database design to animated interfaces.",
      "currentlyBuilding": ["FlahaaPro (agricultural workforce SaaS)", "Baz Academy (Arabic e-learning platform)"],
      "skills": ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "NestJS", "MongoDB", "PostgreSQL", "GSAP", "Docker"],
      "school": "École Numérique Ahmed Al Hansali",
      "sharedSchool": true,
      "portfolioUrl": "https://mch-22.vercel.app/",
      "github": "",
      "linkedin": "",
      "details": {
        "about": "Full-stack web developer who builds products end to end, from database design to polished, animated interfaces. Works mainly with the MERN stack, Next.js and NestJS, and is currently shipping FlahaaPro and Baz Academy.",
        "availability": "Available for freelance work.",
        "focusAreas": [
          { "title": "Full-stack web apps", "text": "MERN and Next.js applications built end to end, from schema design to a coherent interface." },
          { "title": "Frontend engineering", "text": "React and Next.js interfaces with Redux Toolkit and Tailwind, responsive on every screen." },
          { "title": "Backend & APIs", "text": "REST APIs with Node, Express, NestJS and Fastify, with JWT authentication and validation, on MongoDB or PostgreSQL." },
          { "title": "AI features", "text": "RAG pipelines, pgvector search, and AI summaries and quiz generation in real product flows." },
          { "title": "Motion & interaction", "text": "GSAP scroll animation and micro-interactions that guide attention." },
          { "title": "Delivery & testing", "text": "Docker, GitHub Actions, Vitest and Playwright." }
        ],
        "skillGroups": [
          { "group": "Languages", "items": ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
          { "group": "Frontend", "items": ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "GSAP"] },
          { "group": "Backend", "items": ["Node.js", "Express", "NestJS", "Fastify", "JWT"] },
          { "group": "Databases", "items": ["MongoDB", "PostgreSQL", "pgvector"] },
          { "group": "Tools & testing", "items": ["Docker", "GitHub Actions", "Vitest", "Playwright"] }
        ],
        "projects": [
          { "name": "FlahaaPro", "description": "Agricultural workforce SaaS platform." },
          { "name": "Baz Academy", "description": "Arabic e-learning platform." },
          { "name": "Secure Crowdfunding Backend API", "description": "Backend API for a crowdfunding platform." },
          { "name": "SubLedger", "description": "FinTech subscription backend API." },
          { "name": "InvoiceFund", "description": "Crowdfunding single-page application." },
          { "name": "AniVerse", "description": "Anime discovery app." },
          { "name": "Landing pages", "description": "Fitness, travel agency, watches and NFT marketplace landing pages." }
        ],
        "journey": [
          { "title": "Full-Stack Web Development", "place": "École Numérique Ahmed Al Hansali (ENAA)", "note": "Intensive full-stack training covering JavaScript, the MERN stack, API design and deployment. First-year project: FlahaaPro." },
          { "title": "Physics, Electronics", "place": "University", "note": "Electronics and physics foundation." },
          { "title": "Self-directed learning", "note": "AI, LLMs and RAG; Linux system administration." }
        ]
      }
    },
    {
      "id": "ayoub-sofi",
      "name": "Ayoub Sofi",
      "role": "Full Stack Developer",
      "bio": "Designs and builds scalable web applications with clean architecture, from the Laravel API to the React interface.",
      "currentlyBuilding": ["DelishUp (pastry shop platform)", "ElectroKamal (e-commerce platform)"],
      "skills": ["Laravel", "PHP", "React", "MySQL", "Tailwind CSS", "REST API", "Sanctum", "Docker", "Git"],
      "school": "ISTA Kasba Tadla",
      "sharedSchool": false,
      "portfolioUrl": "https://ayoubsofi.dev/",
      "github": "",
      "linkedin": "",
      "details": {
        "about": "Full-stack developer who designs and builds modern, scalable web applications with clean architecture, intuitive interfaces and reliable backend systems.",
        "availability": "Open to freelance projects, contract opportunities, internships and full-time roles.",
        "focusAreas": [
          { "title": "Backend development", "text": "Well-structured Laravel back ends with Eloquent, REST APIs and API authentication." },
          { "title": "Frontend development", "text": "Responsive React interfaces with Tailwind CSS, Vite and Axios." },
          { "title": "Database design", "text": "Schemas, migrations, relationships and query optimization with MySQL." },
          { "title": "Authentication & security", "text": "Laravel Sanctum, role-based access control, authorization and validation." },
          { "title": "Architecture", "text": "MVC, API-first design and clean architecture for maintainable codebases." }
        ],
        "skillGroups": [
          { "group": "Backend", "items": ["Laravel", "PHP", "Eloquent ORM", "REST API", "API Authentication"] },
          { "group": "Frontend", "items": ["React", "JavaScript", "Tailwind CSS", "Vite", "Axios"] },
          { "group": "Database", "items": ["MySQL", "Database Design", "Migrations", "Query Optimization"] },
          { "group": "Security", "items": ["Laravel Sanctum", "RBAC", "Authorization", "Validation"] },
          { "group": "Tools", "items": ["Git", "GitHub", "Docker", "Composer", "npm", "Linux", "VS Code"] }
        ],
        "projects": [
          { "name": "ElectroKamal", "status": "Completed", "description": "E-commerce platform for an electronics store with catalog management, new and used product filters and cash-on-delivery ordering.", "stack": ["Laravel", "React", "REST API", "MySQL", "Docker", "Tailwind CSS"] },
          { "name": "DelishUp", "status": "In development", "description": "Pastry shop platform with product management, ordering workflows and a customer-facing interface.", "stack": ["Laravel", "React", "MySQL", "Tailwind CSS"] },
          { "name": "Meettora", "status": "Completed", "description": "Medical management platform built around an API-first Laravel back end and a React front end.", "stack": ["Laravel", "React", "REST API", "MySQL", "Sanctum"] },
          { "name": "GestionFactures", "status": "Completed", "description": "Invoice management application for clients, invoices, payments and PDF documents.", "stack": ["Laravel", "PHP", "MySQL", "Blade"] }
        ],
        "journey": [
          { "period": "2025 to present", "title": "Full Stack Development", "place": "Independent projects", "note": "Building Laravel and React applications, from API design to production-ready interfaces." },
          { "period": "2023 to 2025", "title": "Specialized Technician, Digital Development", "place": "ISTA Kasba Tadla", "note": "Specialized technical training in digital development." },
          { "period": "2023", "title": "Baccalauréat, Mathematical Sciences A" }
        ]
      }
    }
  ]
}
```

# src/data/projects.js

```js
/**
 * Portfolio Projects — Single Source of Truth
 * Plain ESM, no JSX, no React dependencies.
 * Used by: src/features/github/components/Projects.jsx
 * Build scripts derive repo keys from this data.
 */

export const PROJECTS = [
  {
    id: 'doc-audio-search',
    cat: 'python',
    img: '/images/docai.webp',
    alt: 'Intelligent Document & Audio Search – RAG search over documents and audio',
    github: 'https://github.com/Youssef-Errachid/intelligent-document-audio-search--system',
    title: 'Intelligent Document & Audio Search – RAG Search System',
    desc: 'A full-stack search engine over PDFs, DOCX, CSV, XML and audio recordings, with keyword, semantic and hybrid search plus an AI assistant that answers with cited sources.',
    tech: ['Python', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Whisper', 'Apache Tika', 'Docker'],
    overview:
      'An internship project: a RAG-based system that makes documents and audio searchable by keywords or by meaning. Files go through an extraction pipeline (Tika with OCR for documents, ffmpeg + faster-whisper for audio), get stored in MongoDB, then indexed in Solr for both BM25 keyword search and vector (KNN) search. A FastAPI backend serves the search and the assistant to a React frontend, and every result points back to its source file, with timestamps for audio.',
    features: [
      'Hybrid search merging BM25 and vector results with Reciprocal Rank Fusion',
      'AI assistant (RAG) powered by a local LLM through Ollama, citing the passages it used',
      'Audio transcription with timestamps, so results jump to the exact moment',
      'OCR extraction for scanned documents via Apache Tika',
      'Duplicate detection with file, audio and text hashes (SHA-256)',
      'Falls back to keyword search automatically when the embedding model is down',
    ],
    challenges:
      'My first project in Python and FastAPI. The hardest part was combining keyword and semantic results whose scores are not comparable, which I solved with rank-based fusion (RRF), and keeping the assistant grounded in the documents instead of inventing answers.',
    screenshots: [
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-25.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-41.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-51.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-01-59.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 20-02-09.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-44.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-43-54.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-40.png',
      '/images/Intelligent Document & Audio Search/Screenshot from 2026-11-27 23-44-50.png',
    ],
  },
  {
    id: 'e-social',
    cat: 'java',
    img: '/images/e-social-systems.png',
    alt: 'e-Social Systems – Java EE Social Security Management Platform',
    github: 'https://github.com/Youssef-Errachid/e-Social-Systems.git',
    title: 'e-Social Systems – Enterprise Social Security Application',
    desc: 'A full-stack Java EE app that simulates a social security platform for managing employers, workers, declarations, and contribution rules.',
    tech: ['Java EE', 'Servlets & JSP', 'JPA / Hibernate', 'MySQL', 'Tomcat', 'MVC Architecture'],
  },
  {
    id: 'finpay',
    cat: 'java',
    img: '/images/finpay.png',
    alt: 'FinPay – Payment Management System',
    github: 'https://github.com/Youssef-Errachid/FinPay',
    title: 'FinPay – Payment & Invoicing Management System',
    desc: 'A Java FinTech app for managing clients, invoices, payments, commissions, and financial reports in one place.',
    tech: ['Java', 'JDBC', 'MySQL', 'PDF Generation', 'Excel Export', 'OOP', 'Maven'],
  },
  {
    id: 'xtrade',
    cat: 'java',
    img: '/images/XTrade.png',
    alt: 'XTrade – Simplified Trading System',
    github: 'https://github.com/Youssef-Errachid/Xtrade-App',
    title: 'XTrade – Simplified Trading System',
    desc: 'A Java console app that simulates trading with portfolios, asset transactions, and transaction history tracking.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'ebank',
    cat: 'java',
    img: '/images/E-bank.png',
    alt: 'E-BANK – Bank Management System',
    github: 'https://github.com/Youssef-Errachid/E-BANK-Bank-Management-System',
    title: 'E-BANK – Bank Management System',
    desc: 'A Java console banking app for managing accounts, deposits, withdrawals, transfers, and basic account operations.',
    tech: ['Java', 'OOP', 'Console App', 'Data Validation'],
  },
  {
    id: 'course',
    cat: 'java',
    img: '/images/course-management.png',
    alt: 'Online Course Management System – Java Console App',
    github: 'https://github.com/Youssef-Errachid/System-de-gestion-de-cours-en-line.git',
    title: 'EduManager – Online Course Management System',
    desc: 'A Java console app for managing students, instructors, courses, and registrations in an online learning system.',
    tech: ['Java', 'OOP', 'Collections Framework', 'Console App', 'Input Validation'],
  },
  {
    id: 'library',
    cat: 'javascript',
    img: '/images/library-system.png',
    alt: 'Library Management System – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Library-Management-System',
    title: 'BiblioManager – Library Management System',
    desc: 'A Node.js console app that simulates library operations for books, subscribers, and borrowing transactions.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Relational Logic', 'State Management'],
  },
  {
    id: 'todo',
    cat: 'javascript',
    img: '/images/todo-list.png',
    alt: 'To-Do List – JS Console App',
    github: 'https://github.com/Youssef-Errachid/Todo-List-Manager',
    title: 'Taskify – Interactive To-Do List Manager',
    desc: 'A Node.js console app for creating, updating, completing, and organizing daily tasks with CRUD operations.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'CRUD Operations', 'Array Manipulation'],
  },
  {
    id: 'calculator',
    cat: 'javascript',
    img: '/images/calculator.png',
    alt: 'JavaScript Console Calculator App',
    github: 'https://github.com/Youssef-Errachid/calculator-project',
    title: 'JS CALCULATOR – JavaScript Console App',
    desc: 'A Node.js console calculator for arithmetic and scientific operations with history tracking and validation.',
    tech: ['JavaScript', 'Node.js', 'Console App', 'Data Validation', 'Data Structures'],
  },
  {
    id: 'rps',
    cat: 'cpp',
    img: '/images/rock-paper-scissors.png',
    alt: 'Rock Paper Scissors Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Rock-Paper-ScissRock-Paper-Scissors-gameors-game/tree/master',
    title: 'ROCK PAPER SCISSORS GAME – C++ Console App',
    desc: 'A C++ console game where players compete against the computer in Rock, Paper, Scissors with score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Logic'],
  },
  {
    id: 'mathquiz',
    cat: 'cpp',
    img: '/images/math-quiz-game.png',
    alt: 'Math Quiz Game - C++ Console App',
    github: 'https://github.com/Youssef-Errachid/Math-Quiz-Game/blob/master/MathOperationsQuiz.cpp',
    title: 'MATH QUIZ GAME – C++ Console App',
    desc: 'A C++ quiz game that generates math questions with multiple difficulty levels and score tracking.',
    tech: ['C++', 'Console App', 'Enums', 'Structs', 'Random Generation'],
  },
];

export const FILTERS = [
  { label: 'All Projects', value: 'all' },
  { label: 'Python / AI', value: 'python' },
  { label: 'Java / Java EE', value: 'java' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'C++', value: 'cpp' },
];

/**
 * Extract lowercase "owner/repo" key from a GitHub URL.
 * Handles .git suffix, /tree/branch, /blob/path, etc.
 */
export function repoKeyFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return `${owner}/${repo}`.replace(/\.git$/, '').toLowerCase();
  } catch {
    return '';
  }
}

/** Get all repo keys for this portfolio */
export const REPO_KEYS = PROJECTS.map(p => repoKeyFromUrl(p.github)).filter(Boolean);

// TODO(verify): library-management-system and todo-list-manager are missing from GitHub API response.
// Check if these repos exist on GitHub with these exact names (case-sensitive), or if they are private/forks.
// URLs: Library-Management-System, Todo-List-Manager
```

# src/data/README.md

```md
# Manual Data Files

This directory contains **manually maintained JSON files** for data that has no public API or requires curation. Never commit credentials or tokens.

---

## `hackerrank.manual.json`

Primary source of truth for HackerRank data displayed on the portfolio.

### When to Update

Update this file when:
- You earn new badges on HackerRank
- You earn new certificates
- Your stats change (level, country, problems solved)
- You want to override API data

### Fields

| Field | Required | Source | Notes |
|-------|----------|--------|-------|
| `username` | ✅ | Manual | Your HackerRank username |
| `profileUrl` | ✅ | Manual | Full profile URL |
| `profile.name` | ✅ | Manual | Display name |
| `profile.country` | ✅ | Manual | Country shown on profile |
| `profile.level` | ✅ | Manual | Current HackerRank level |
| `profile.avatar` | ❌ | Manual | Optional avatar URL |
| `badges[]` | ✅ | Manual + API | Array of `{name, stars, category}`. API values override for matching badge names. |
| `certificates[]` | ❌ | Manual only | Array of `{title, url}`. **Only manual** - API doesn't provide this. |
| `stats.level` | ✅ | Manual + API | Current level |
| `stats.country` | ✅ | Manual + API | Country |
| `stats.totalProblemsSolved` | ❌ | Manual + API | Total problems solved |
| `stats.totalSubmissions` | ❌ | Manual + API | From submission_histories |
| `stats.tracks.*` | ❌ | Manual + API | Track-specific scores/ranks from scores_elo |

### Updating Badges

Badges from the API will **override** manual entries with matching `name`. To add a new badge:
1. Add to `badges` array in this file, OR
2. Wait for API fetch (runs at build time)

### Updating Certificates

Certificates **only come from this file** (API doesn't provide them). Add entries like:
\`\`\`json
{ "title": "Certificate Name", "url": "https://www.hackerrank.com/certificates/..." }
\`\`\`

> TODO(verify): add real certificate URLs. Placeholder URLs containing `...` are treated as invalid and render as plain text instead of links.

### Updating Stats

Stats are merged: API values override manual where present. Manual values act as fallbacks.

### Updating the Snapshot

Run locally:
\`\`\`bash
npm run hackerrank:fetch
\`\`\`

On Netlify, the snapshot regenerates on every deploy (chained in `prebuild`).

---

## `courses.manual.json`

**Source of truth** for the "Courses & Training" section. All data is manual — no API, no scraping, no auth.

### Structure

\`\`\`json
{
  "platform": "ProgrammingAdvices",
  "platformUrl": "https://programmingadvices.com",
  "updatedAt": "2026-12-12",
  "completedGroups": [
    { "topic": "Topic Name", "courses": ["Course 1", "Course 2"] }
  ],
  "learning": ["Current Course 1", "Current Course 2"],
  "certificates": [{ "title": "Cert Name", "url": "https://..." }]
}
\`\`\`

### How to Update

1. **Move a course from `learning` to `completedGroups`**  
   When you finish a course, remove it from the `learning` array and add it to the appropriate topic group in `completedGroups` (create a new group if needed).

2. **Add new topics/groups**  
   Append a new object to `completedGroups` with `topic` and `courses` array.

3. **Add certificates**  
   When you earn a verifiable certificate, add it to `certificates` array as `{ "title": "...", "url": "..." }`. The URL must be a public verification link.

4. **Update `updatedAt`**  
   Change `updatedAt` to today's date in ISO format (`YYYY-MM-DD`). This displays as "Updated Mon D, YYYY" in the footer.

5. **Rebuild**  
   Run `npm run build` — the JSON is imported at build time, no separate fetch step needed.

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `platform` | ✅ | Display name of the learning platform |
| `platformUrl` | ✅ | Public homepage (not dashboard/login) |
| `updatedAt` | ✅ | ISO date string, shown in footer |
| `completedGroups[]` | ✅ | Array of `{ topic, courses[] }` |
| `learning[]` | ❌ | Current courses — hidden if empty |
| `certificates[]` | ❌ | Verifiable certs — hidden if empty |

### Design Notes

- **No images/logos** — text-only chips for courses.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks hidden.

---

## `stackoverflow.manual.json`

Manual fallback for Stack Overflow profile data. Used when the build-time snapshot (`public/stackoverflow-data.json`) fails to load.

### Structure

\`\`\`json
{
  "id": "27313124",
  "profileUrl": "https://stackoverflow.com/users/27313124",
  "name": "Youssef Errachid"
}
\`\`\`

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `id` | ✅ | Stack Overflow user ID as **string** (must match `STACKOVERFLOW_USER_ID` in `src/features/stackoverflow/utils.js`) |
| `profileUrl` | ✅ | Full profile URL |
| `name` | ✅ | Display name |

### Notes

- The `id` **must be a string** (not a number) to match the validation in `scripts/stackoverflow/shape.mjs` (`String(data.profile.id) !== STACKOVERFLOW_USER_ID`).
- This file is only used as a browser fallback when the build-time API fetch fails. The primary data source is `public/stackoverflow-data.json` generated by `scripts/stackoverflow/fetch.mjs`.
- If the API fetch succeeds, this manual file is not used at all.

---

## `network.manual.json`

**Source of truth** for the "Developer Network" section. All data is manual — no API, no scraping, no auth.

### Structure

\`\`\`json
{
  "intro": "Developers from my circle, with links to their work.",
  "developers": [
    {
      "id": "unique-slug",
      "name": "Full Name",
      "role": "Full-Stack Web Developer",
      "bio": "Short bio describing their focus and expertise.",
      "currentlyBuilding": ["Project 1", "Project 2"],
      "skills": ["JavaScript", "React", "Node.js", "..."],
      "school": "École Numérique Ahmed Al Hansali",
      "sharedSchool": true,
      "portfolioUrl": "https://their-portfolio.example.com",
      "github": "https://github.com/theirusername",
      "linkedin": "https://linkedin.com/in/theirusername"
    }
  ]
}
\`\`\`

### How to Add Another Developer

1. **Ask the person first** — confirm they are comfortable being featured with a link to their public portfolio/GitHub/LinkedIn.

2. **Copy an existing object** in the `developers` array and paste it as a new entry.

3. **Fill in the fields:**
   - `id`: Unique lowercase slug (e.g., `firstname-lastname`)
   - `name`: Their full name
   - `role`: Current title/role
   - `bio`: 1–2 sentence description
   - `currentlyBuilding`: Array of project names (shown as a bullet list)
   - `skills`: Array of technology names (rendered as chips, same style as Technical Arsenal)
   - `school`: Shared school name (only if `sharedSchool: true`)
   - `sharedSchool`: `true` to show the "Same school" badge, `false` to hide it
   - `portfolioUrl`: **Required for the main button** — if empty or missing, the "Visit portfolio" button is hidden entirely (no dead links)
   - `github`: Optional — if provided, shows a GitHub icon button
   - `linkedin`: Optional — if provided, shows a LinkedIn icon button

4. **Rebuild**
   Run `npm run build` — the JSON is imported at build time, no separate fetch step needed.

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `intro` | ✅ | Section intro text |
| `developers[].id` | ✅ | Unique slug for React key |
| `developers[].name` | ✅ | Display name |
| `developers[].role` | ✅ | Role/title |
| `developers[].bio` | ✅ | Short bio |
| `developers[].currentlyBuilding` | ❌ | Array of project names — hidden if empty |
| `developers[].skills` | ✅ | Array of tech names — rendered as chips |
| `developers[].school` | ❌ | Only used when `sharedSchool: true` |
| `developers[].sharedSchool` | ✅ | `true` shows "Same school" badge |
| `developers[].portfolioUrl` | ❌ | **If empty, main button is hidden** |
| `developers[].github` | ❌ | Shows GitHub icon button when present |
| `developers[].linkedin` | ❌ | Shows LinkedIn icon button when present |

### Design Notes

- **No photos** — avatar shows initials only (auto-generated from name).
- **No external images** — keeps the section fast and privacy-friendly.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation, `aria-label`s on icon buttons.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks/buttons hidden.
- **Empty URLs are never rendered** — no dead `#` links or placeholder buttons.

---

### `details` object (optional, per developer)

When present, a **"View details"** button appears on the card, opening a modal with rich profile information. Every field inside `details` is **optional** — sections with no data are simply hidden.

#### Structure

\`\`\`json
"details": {
  "about": "string — 1–3 sentences, shown at the top of the modal",
  "availability": "string — shown with a green dot in the header (e.g., \"Available for freelance work.\")",
  "focusAreas": [
    { "title": "Area name", "text": "Description shown in a 2-column grid card" }
  ],
  "skillGroups": [
    { "group": "Group name", "items": ["Skill 1", "Skill 2"] }
  ],
  "projects": [
    { "name": "Project name", "status": "Completed | In development", "description": "Short description", "stack": ["Tech 1", "Tech 2"] }
  ],
  "journey": [
    { "period": "2023 to 2025", "title": "Role", "place": "Institution", "note": "Details" }
  ]
}
\`\`\`

#### Field Details

| Field | Required | Notes |
|-------|----------|-------|
| `about` | ❌ | Paragraph text, shown in modal header area |
| `availability` | ❌ | Rendered with a pulsing dot icon in modal header |
| `focusAreas[]` | ❌ | Array of `{title, text}` — shown as a responsive 2-col grid of cards |
| `skillGroups[]` | ❌ | Array of `{group, items[]}` — each group heading + chips (reuses `.skill-tag` style) |
| `projects[]` | ❌ | Array of `{name, status?, description, stack?}` — status badge: Completed (teal), In development (amber) |
| `journey[]` | ❌ | Array of `{period?, title, place?, note?}` — vertical timeline, empty fields hidden |

#### URL Validation (important!)

- `portfolioUrl`, `github`, `linkedin` **must be full `https://` (or `http://`) URLs** when provided.
- The helper `isValidUrl()` in `src/utils/url.js` validates them (re-exported from `src/features/network/utils.js`).
- **Invalid or empty URLs are never rendered** — buttons/links are hidden entirely.
- In the modal footer:
  - If `portfolioUrl` is valid → teal "Visit {firstName}'s portfolio" button (opens new tab)
  - If `portfolioUrl` is empty/invalid → muted text "Portfolio link coming soon" (no dead button)
  - GitHub/LinkedIn icon buttons only appear when their URLs are valid

#### How to Add a Developer (updated)

1. **Ask the person first** — confirm they are comfortable being featured. **Send them the full `details` text for review before publishing.**
2. Copy an existing object in the `developers` array and paste as a new entry.
3. Fill base fields (see table above).
4. **Optionally add a `details` object** with any subset of the fields above. All are optional.
5. Ensure all URLs are valid `https://` links.
6. Run `npm run build` — JSON is imported at build time.

#### Dev Warning

In development mode, if a developer has no valid `portfolioUrl`, a one-time console warning is logged:  
`[Developer Network] "Name" (id) has no valid portfolioUrl. The modal will show "Portfolio link coming soon" instead of a button.`

#### Design Notes

- **No photos** — avatar shows initials only (auto-generated from name).
- **No external images** — keeps the section fast and privacy-friendly.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation, `aria-label`s on icon buttons, focus trap in modal, focus returns to trigger on close.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks/buttons hidden.
- **Empty URLs are never rendered** — no dead `#` links or placeholder buttons.
- **Animations** — GSAP fade+scale (0.25s) for modal, respects `prefers-reduced-motion`.
```

# src/data/site.js

```js
/**
 * Single source of truth for site-wide metadata, links, and navigation.
 * All components should import from here instead of hardcoding values.
 */

import { CONTACT_INFO } from '../constants/contact';

export const SITE = {
  name: 'Youssef Errachid',
  role: 'Full-Stack Developer · Java, Spring Boot & React',
  location: 'Morocco',
  email: CONTACT_INFO.email,
  resumeUrl: '/files/Youssef-Errachid-CV.pdf',
  links: {
    github: CONTACT_INFO.github,
    hackerrank: 'https://www.hackerrank.com/profile/yousseferrachid1',
    stackoverflow: 'https://stackoverflow.com/users/27313124',
    dockerhub: CONTACT_INFO.dockerhub,
    linkedin: CONTACT_INFO.linkedin,
  },
};
```

# src/data/stackoverflow.manual.json

```json
{
  "id": "27313124",
  "profileUrl": "https://stackoverflow.com/users/27313124",
  "name": "Youssef Errachid"
}
```

# src/features/courses/components/CoursesPanel.jsx

```jsx
import coursesData from '../../../data/courses.manual.json';
import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import { useReveal } from '../../../hooks/useReveal';
import { isValidUrl } from '../../../utils/url';

/**
 * Courses Panel — renders only the panel content for the Profiles tab switcher.
 * No section wrapper, no section heading. Styled to match other tab panels.
 */
export default function CoursesPanel() {
  const {
    platform,
    platformUrl,
    updatedAt,
    completedGroups = [],
    learning = [],
    certificates = [],
  } = coursesData;

  const coursesRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  // Total completed courses across all groups
  const totalCourses = Array.isArray(completedGroups)
    ? completedGroups.reduce((sum, group) => sum + (Array.isArray(group.courses) ? group.courses.length : 0), 0)
    : 0;

  // Format date: "Dec 12, 2026"
  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return iso;
    }
  };

  return (
    <SectionErrorBoundary>
      <div className="courses-panel" style={{ padding: '0' }} ref={coursesRef}>
        {/* Header line */}
        {totalCourses > 0 && (
          <p className="courses-panel-header" style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'var(--accent)',
            marginBottom: '20px',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }} data-reveal>
            {totalCourses} course{totalCourses !== 1 ? 's' : ''} completed on <strong>{platform}</strong>
          </p>
        )}

        {/* Completed Groups */}
        {Array.isArray(completedGroups) && completedGroups.length > 0 && (
          <div className="courses-groups" data-reveal>
            {completedGroups.map((group, groupIndex) => {
              const topic = group?.topic;
              const courses = Array.isArray(group?.courses) ? group.courses : [];
              if (!topic || courses.length === 0) return null;
              return (
                <article key={groupIndex} className="course-group" style={{ marginBottom: '24px' }}>
                  <h4 className="course-group-topic" style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'var(--text-light)',
                    marginBottom: '10px',
                    fontFamily: 'var(--font-main)',
                  }}>
                    {topic}
                  </h4>
                  <ul className="course-list" style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}>
                    {courses.map((course, courseIndex) => (
                      <li key={courseIndex} className="course-chip" style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: 'var(--text-light)',
                        background: 'var(--bg-primary)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        transition: 'var(--transition)',
                      }}>
                        {course}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}

        {/* Currently Learning */}
        {Array.isArray(learning) && learning.length > 0 && (
          <div className="courses-learning" style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--bg-tertiary)' }} data-reveal>
            <h4 className="course-subtitle" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--accent)',
              marginBottom: '10px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              Currently learning
            </h4>
            <div className="learning-chips" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
              {learning.map((item, idx) => (
                <span
                  key={idx}
                  className="learning-chip"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--accent)',
                    background: 'var(--accent-tint)',
                    border: '1px solid rgba(100, 255, 218, 0.2)',
                    padding: '5px 10px',
                    borderRadius: '999px',
                    transition: 'var(--transition)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certificates */}
        {Array.isArray(certificates) && certificates.length > 0 && (
          <div className="courses-certificates" style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--bg-tertiary)' }} data-reveal>
            <h4 className="course-subtitle" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--accent)',
              marginBottom: '10px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              Certificates
            </h4>
            <ul className="cert-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {certificates.map((cert, idx) => (
                <li key={idx} className="cert-item" style={{
                  background: 'rgba(10, 25, 47, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  transition: 'var(--transition)',
                }}>
                  {isValidUrl(cert.url) ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 18px',
                        color: 'var(--text-light)',
                        textDecoration: 'none',
                      }}
                    >
                      <i className="fas fa-certificate" style={{ color: 'var(--accent)', fontSize: '16px' }} aria-hidden="true" />
                      <span>{cert.title}</span>
                      <i className="fas fa-external-link-alt" style={{ marginLeft: 'auto', color: 'var(--text-dark)', fontSize: '12px' }} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="cert-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 18px',
                        color: 'var(--text-light)',
                        textDecoration: 'none',
                      }}
                    >
                      <i className="fas fa-certificate" style={{ color: 'var(--accent)', fontSize: '16px' }} aria-hidden="true" />
                      <span>{cert.title}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Platform link */}
        {platformUrl && (
          <div className="courses-platform-link" style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--bg-tertiary)', textAlign: 'center' }} data-reveal>
            <a
              href={platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.875rem 1.5rem', fontSize: '13px' }}
            >
              <i className="fas fa-external-link-alt" aria-hidden="true" />
              <span>View platform</span>
            </a>
          </div>
        )}

        {/* Footer — Updated date */}
        {updatedAt && (
          <p className="courses-updated" style={{
            marginTop: '20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--text-dark)',
            textAlign: 'center',
          }} data-reveal>
            Updated {formatDate(updatedAt)}
          </p>
        )}
      </div>
    </SectionErrorBoundary>
  );
}
```

# src/features/dockerhub/components/DockerHubSection.jsx

```jsx
import { useContext } from 'react';
import { DockerHubContext } from '../DockerHubProvider';
import { timeAgo } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';

export default function DockerHubSection() {
  const { data, loading, error } = useContext(DockerHubContext);
  const dhRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="dockerhub" className="hr-section" ref={dhRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>Docker Hub</h2>

      {loading && <DockerHubSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load Docker Hub data — {error}</p>}

      {data && (
        <>
          {/* Profile header */}
          <div className="hr-profile" data-reveal>
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt={data.profile.displayName} className="hr-avatar" />
            )}
            <div className="hr-profile-info">
              <p className="hr-label">
                <span className="hr-live-dot"></span> {data.generatedAt ? `Updated ${timeAgo(data.generatedAt)}` : ''}
              </p>
              <h3 className="hr-name">{data.profile.displayName}</h3>
              <p className="hr-handle">@{data.profile.username}</p>
              {data.profile.description && <p className="hr-bio">{data.profile.description}</p>}
            </div>
            <div className="hr-stats">
              <Stat value={data.profile.publicRepos} label="Public Repos" />
              <Stat value={data.profile.totalPulls} label="Total Pulls" />
              <Stat value={data.profile.totalStars} label="Total Stars" />
            </div>
          </div>

          {/* Repositories */}
          {data.repositories && data.repositories.length > 0 && (
            <div className="hr-repos-section" data-reveal>
              <p className="hr-subtitle">Public Repositories</p>
              <div className="hr-repos-grid">
                {data.repositories.map((repo) => (
                  <a
                    key={`${repo.namespace || ''}/${repo.name}`}
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hr-repo"
                  >
                    <div className="hr-repo-top">
                      <i className="fab fa-docker" style={{ color: 'var(--accent)', marginRight: '8px' }} />
                      <span className="hr-repo-name">{repo.name}</span>
                    </div>
                    <p className="hr-repo-desc">{repo.description || 'No description provided.'}</p>
                    <div className="hr-repo-meta">
                      <span><i className="fas fa-download" style={{ marginRight: '4px' }}></i> {repo.pullCount.toLocaleString()} pulls</span>
                      <span><i className="fas fa-star" style={{ marginRight: '4px' }}></i> {repo.starCount}</span>
                      {repo.lastUpdated && <span className="hr-updated">Updated {timeAgo(repo.lastUpdated)}</span>}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* No repositories message */}
          {data.repositories && data.repositories.length === 0 && (
            <p className="hr-empty" data-reveal>No public repositories to display.</p>
          )}
        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={SITE.links.dockerhub} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-docker" style={{ marginRight: '10px' }}></i>View on Docker Hub
        </a>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="hr-stat">
      <span className="hr-stat-num">{typeof value === 'number' ? value.toLocaleString() : value}</span>
      <span className="hr-stat-label">{label}</span>
    </div>
  );
}

function DockerHubSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading Docker Hub data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-stats">
        {[1, 2, 3].map((n) => (
          <div key={n} className="hr-sk gh-sk-card"></div>
        ))}
      </div>
      <div className="hr-repos-section">
        <p className="hr-subtitle">Public Repositories</p>
        <div className="hr-repos-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

# src/features/dockerhub/components/index.js

```js
export { default as DockerHubSection } from './DockerHubSection';
```

# src/features/dockerhub/DockerHubProvider.jsx

```jsx
import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for Docker Hub data loaded once from /dockerhub-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const DockerHubContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the Docker Hub API from the browser.
 */
export function DockerHubProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;

    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/dockerhub-data.json', {
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch {
        // If snapshot fails, we don't have a manual fallback for Docker Hub yet
        // The data will remain null with loading=false, showing an error state
        if (alive) setState({ data: null, loading: false, error: 'Failed to load Docker Hub snapshot' });
      }
    };

    loadSnapshot();
    return () => { alive = false; };
  }, []);

  return (
    <DockerHubContext.Provider value={state}>
      {children}
    </DockerHubContext.Provider>
  );
}

/**
 * Thin hook to read the shared Docker Hub data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useDockerHub() {
  const context = useContext(DockerHubContext);
  if (!context) {
    throw new Error('useDockerHub must be used within a DockerHubProvider');
  }
  return context;
}
```

# src/features/dockerhub/utils.js

```js
/**
 * Utility functions for Docker Hub data formatting.
 */

import { timeAgo } from '../../utils/time';

export { timeAgo };

/**
 * Format a number with locale-specific grouping.
 */
export function formatNumber(num) {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString();
}
```

# src/features/github/components/ActivityFeed.jsx

```jsx
import { timeAgo } from '../utils';

/** Recent public GitHub activity (pushes, new repos, PRs, stars...). */
export default function ActivityFeed({ items, login }) {
  if (!items?.length) return null;

  // Hide the owner prefix for your own repos: "Youssef-Errachid/FinPay" → "FinPay"
  const shortName = (repo) => (repo.startsWith(`${login}/`) ? repo.split('/')[1] : repo);

  return (
    <div className="gh-feed">
      <p className="gh-subtitle">Recent activity</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span className="gh-feed-icon">
              <i className={item.icon}></i>
            </span>
            <span className="gh-feed-text">
              {item.text}{' '}
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {shortName(item.repo)}
              </a>
            </span>
            <span className="gh-feed-time">{timeAgo(item.at)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

# src/features/github/components/ContributionGraph.jsx

```jsx
import { useEffect, useRef } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay();
const monthOf = (date) => new Date(`${date}T00:00:00Z`).getUTCMonth();

/** GitHub-style contribution heatmap. */
export default function ContributionGraph({ calendar }) {
  const scrollRef = useRef(null);

  // On small screens, start scrolled to the most recent weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [calendar]);

  if (!calendar?.weeks?.length) return null;

  const max = Math.max(1, ...calendar.weeks.flat().map((d) => d.count));
  const level = (count) => (count === 0 ? 0 : Math.min(4, Math.ceil((count / max) * 4)));

  // Month label above the first week of each month
  const monthLabels = calendar.weeks.map((week, i) => {
    const m = monthOf(week[0].date);
    const prev = i > 0 ? monthOf(calendar.weeks[i - 1][0].date) : null;
    return m !== prev ? MONTHS[m] : '';
  });

  return (
    <div className="gh-cal-wrap">
      <p className="gh-subtitle gh-cal-title">
        <strong>{calendar.total}</strong> contributions {calendar.label}
      </p>

      <div className="gh-cal-scroll" ref={scrollRef}>
        <div className="gh-cal-months" style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, var(--cell))` }}>
          {monthLabels.map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>

        <div className="gh-cal" style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, var(--cell))` }}>
          {calendar.weeks.map((week, w) =>
            week.map((day) => (
              <span
                key={day.date}
                className={`gh-cell lvl-${level(day.count)}`}
                style={{ gridColumn: w + 1, gridRow: weekday(day.date) + 1 }}
                title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
              ></span>
            ))
          )}
        </div>
      </div>

      <div className="gh-cal-legend">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`gh-cell lvl-${l}`}></span>
        ))}
        More
      </div>
    </div>
  );
}
```

# src/features/github/components/GithubActivity.jsx

```jsx
import { GITHUB_USERNAME, LANG_COLORS, timeAgo, formatGeneratedAt } from '../utils';
import ContributionGraph from './ContributionGraph';
import ActivityFeed from './ActivityFeed';
import { useReveal } from '../../../hooks/useReveal';

/**
 * Live GitHub panel: profile stats, top languages, contribution heatmap,
 * pinned / recently updated repos and recent activity.
 * Receives the result of useGithub() from the parent.
 */
export default function GithubActivity({ github }) {
  const { data, loading, error } = github;
  const ghRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  const repos = data?.pinned?.length ? data.pinned : data?.latest || [];
  const reposTitle = data?.pinned?.length ? 'Pinned repositories' : 'Recently updated';

  return (
    <div className="gh-wrapper" ref={ghRef}>
      {loading && <GithubSkeleton />}

      {error && <p className="gh-error" data-reveal>Couldn&apos;t load GitHub data — {error}</p>}

      {data && (
        <>
          {/* Profile + stats */}
          <div className="gh-profile" data-reveal>
            <img src={data.profile.avatar} alt={data.profile.name} className="gh-avatar" />
            <div className="gh-profile-info">
              <p className="gh-label">
                <span className="gh-live-dot"></span> {formatGeneratedAt(data.generatedAt)}
              </p>
              <h3 className="gh-name">@{data.profile.login}</h3>
              {data.profile.bio && <p className="gh-bio">{data.profile.bio}</p>}
            </div>
            <div className="gh-stats">
              <Stat value={data.profile.publicRepos} label="Repos" />
              <Stat value={data.profile.totalStars} label="Stars" />
              <Stat value={data.profile.followers} label="Followers" />
            </div>
          </div>

          {/* Language breakdown */}
          {data.languages.length > 0 && (
            <div className="gh-langs" data-reveal>
              <div className="gh-lang-bar">
                {data.languages.map((l) => (
                  <span
                    key={l.name}
                    style={{ width: `${l.percent}%`, background: LANG_COLORS[l.name] || 'var(--accent)' }}
                    title={`${l.name} ${l.percent}%`}
                  ></span>
                ))}
              </div>
              <div className="gh-lang-legend">
                {data.languages.map((l) => (
                  <span key={l.name}>
                    <i style={{ background: LANG_COLORS[l.name] || 'var(--accent)' }}></i>
                    {l.name} <em>{l.percent}%</em>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Contribution heatmap */}
          <div data-reveal>
            <ContributionGraph calendar={data.calendar} />
          </div>

          {/* Pinned or recently updated repos */}
          <p className="gh-subtitle" data-reveal>{reposTitle}</p>
          <div className="gh-repos" data-reveal>
            {repos.map((r) => (
              <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="gh-repo">
                <div className="gh-repo-top">
                  <i className="far fa-folder"></i>
                  <span className="gh-repo-name">{r.name}</span>
                </div>
                <p className="gh-repo-desc">{r.description || 'No description provided.'}</p>
                <div className="gh-repo-meta">
                  {r.language && (
                    <span>
                      <i className="gh-dot" style={{ background: LANG_COLORS[r.language] || 'var(--accent)' }}></i>
                      {r.language}
                    </span>
                  )}
                  <span><i className="far fa-star"></i> {r.stars}</span>
                  <span><i className="fas fa-code-branch"></i> {r.forks}</span>
                  <span className="gh-updated">{timeAgo(r.pushedAt)}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Recent activity */}
          <div data-reveal>
            <ActivityFeed items={data.activity} login={data.profile.login} />
          </div>
        </>
      )}

      <div className="gh-cta" data-reveal>
        <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="btn" id="github-cta-btn">
          <i className="fab fa-github" style={{ marginRight: '10px' }}></i>View all on GitHub
        </a>
      </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="gh-stat">
      <span className="gh-stat-num">{value}</span>
      <span className="gh-stat-label">{label}</span>
    </div>
  );
}

function GithubSkeleton() {
  return (
    <div className="gh-skeleton" aria-label="Loading GitHub data">
      <div className="gh-sk-row">
        <div className="gh-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="gh-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="gh-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="gh-repos">
        {[1, 2, 3].map((n) => (
          <div key={n} className="gh-sk gh-sk-card"></div>
        ))}
      </div>
    </div>
  );
}
```

# src/features/github/components/index.js

```js
export { default as GithubActivity } from './GithubActivity';
export { default as ContributionGraph } from './ContributionGraph';
export { default as ActivityFeed } from './ActivityFeed';
export { default as LastPush } from './LastPush';
export { default as ProjectModal } from './ProjectModal';
export { default as Projects } from './Projects';
```

# src/features/github/components/LastPush.jsx

```jsx
import { timeAgo } from '../utils';

/** Small "Last pushed to X · 2 hours ago" line for the Hero section. */
export default function LastPush({ data }) {
  if (!data?.lastPush) return null;

  const { repo, url, at } = data.lastPush;

  return (
    <div className="last-push">
      <a className="hero-activity" href={url} target="_blank" rel="noopener noreferrer">
        <span className="gh-live-dot"></span>
        Last pushed to <strong>{repo}</strong>
        <span className="hero-activity-time">· {timeAgo(at)}</span>
      </a>
    </div>
  );
}
```

# src/features/github/components/ProjectModal.jsx

```jsx
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useGithub } from '../GithubProvider';
import { repoFromUrl, timeAgo, LANG_COLORS, getRepoDetails } from '../utils';

/**
 * Project details popup: real language breakdown, latest commit and README,
 * all read from the snapshot (no network calls).
 */
export default function ProjectModal({ project, live, demo, onClose }) {
  const demoUrl = demo || live?.homepage;
  const { owner, repo } = repoFromUrl(project.github);
  const { data: githubData } = useGithub();
  const data = getRepoDetails(githubData?.projectDetails, owner, repo);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const previousActiveElement = useRef(null);

  // Close on Escape, trap focus, lock page scroll, focus the close button
  useEffect(() => {
    previousActiveElement.current = document.activeElement;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      // Focus trap: Tab/Shift+Tab within modal
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      // Return focus to the trigger card
      previousActiveElement.current?.focus?.();
    };
  }, [onClose]);

  const modalContent = (
    <div className="pm-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="pm-close" onClick={onClose} aria-label="Close details">
          <i className="fas fa-times"></i>
        </button>

        <div className="pm-img">
          <img src={project.img} alt={project.alt} />
        </div>

        <div className="pm-body">
          <div className="pm-header">
            <h3 id="pm-title" className="pm-title">{project.title}</h3>
            {live && (
              <div className="pm-meta">
                <span className="pm-meta-item"><i className="far fa-star"></i> {live.stars}</span>
                <span className="pm-meta-item"><i className="fas fa-code-branch"></i> {live.forks}</span>
                <span className="pm-meta-item">Updated {timeAgo(live.pushedAt)}</span>
              </div>
            )}
          </div>

          <p className="pm-desc">{project.overview || project.desc}</p>

          {project.tech.length > 0 && (
            <div className="pm-tech">
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}

          {/* Your own write-up (optional fields in PROJECTS) */}
          {project.features?.length > 0 && (
            <div className="pm-section">
              <h4 className="pm-section-title">Key features</h4>
              <ul className="pm-features">
                {project.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-check"></i>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.challenges && (
            <div className="pm-section">
              <h4 className="pm-section-title">Challenges &amp; what I learned</h4>
              <div className="pm-challenges">{project.challenges}</div>
            </div>
          )}

          {project.screenshots?.length > 0 && (
            <div className="pm-section">
              <h4 className="pm-section-title">Screenshots</h4>
              <div className="pm-shots">
                {project.screenshots.map((src, idx) => (
                  <div key={src} className="pm-shot">
                    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View screenshot ${idx + 1}`}>
                      <img src={src} alt={`${project.title} screenshot ${idx + 1}`} loading="lazy" />
                    </a>
                    <span className="pm-shot-label">Click to enlarge</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data && (
            <>
              {data.languages.length > 0 && (
                <div className="pm-section">
                  <h4 className="pm-section-title">Languages</h4>
                  <div className="gh-lang-bar">
                    {data.languages.map((l) => (
                      <span
                        key={l.name}
                        style={{ width: `${l.percent}%`, background: LANG_COLORS[l.name] || 'var(--accent)' }}
                        title={`${l.name} ${l.percent.toFixed(1)}%`}
                      ></span>
                    ))}
                  </div>
                  <div className="gh-lang-legend">
                    {data.languages.map((l) => (
                      <span key={l.name}>
                        <i style={{ background: LANG_COLORS[l.name] || 'var(--accent)' }}></i>
                        {l.name} <em>{l.percent.toFixed(1)}%</em>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {data.lastCommit && (
                <div className="pm-section">
                  <h4 className="pm-section-title">Latest commit</h4>
                  <a className="pm-commit" href={data.lastCommit.url} target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-code-commit"></i>
                    <span className="pm-commit-msg">{data.lastCommit.message}</span>
                    <div className="pm-commit-meta">
                      <code>{data.lastCommit.sha}</code>
                      <span className="pm-commit-time">{timeAgo(data.lastCommit.date)}</span>
                    </div>
                  </a>
                </div>
              )}

              {data.readmeHtml && (
                <div className="pm-section">
                  <h4 className="pm-section-title">README</h4>
                  {/* HTML already sanitized at build time */}
                  <div className="pm-readme" dangerouslySetInnerHTML={{ __html: data.readmeHtml }} />
                </div>
              )}
            </>
          )}

          <div className="pm-actions">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-fill">
              <i className="fab fa-github"></i> View code
            </a>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <i className="fas fa-external-link-alt"></i> Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
```

# src/features/github/components/Projects.jsx

```jsx
import { useCallback, useEffect, useRef, useState } from 'react';
import { useGithub } from '../GithubProvider';
import { repoKeyFromUrl, LANG_COLORS, timeAgo } from '../utils';
import ProjectModal from './ProjectModal';
import { useReveal } from '../../../hooks/useReveal';
import { scheduleRefresh } from '../../../animations/gsap';
import { PROJECTS, FILTERS } from '../../../data/projects';

/**
 * Each project can also have OPTIONAL fields that only show in the details popup:
 *
 *   overview: 'A longer paragraph about the project, the problem it solves, your role...',
 *   features: ['Feature one', 'Feature two', 'Feature three'],
 *   challenges: 'What was hard and how you solved it.',
 *   demo: 'https://your-live-demo.com',   // overrides the GitHub "Website" field
 *   screenshots: ['/images/finpay-2.png', '/images/finpay-3.png'],
 *
 * Leave them out and the popup simply skips those sections.
 */

/**
 * Projects section with filter tabs.
 * Project cards are enriched with stars / forks / last update from the snapshot,
 * a details popup per project, and a live GitHub panel replaces the static CTA.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const { data: githubData } = useGithub();
  const repoMap = githubData?.repoMap || {};

  // Reveal for section heading and filter tabs
  const projectsRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });

  // Stop clicks on links inside a card from also opening the popup
  const stop = (e) => e.stopPropagation();

  const visible = PROJECTS.filter(
    (p) => activeFilter === 'all' || p.cat === activeFilter
  );

  // ── Horizontal carousel ──
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  // Back to the first card when the filter changes, and keep arrows in sync on resize
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    updateEdges();
    window.addEventListener('resize', updateEdges);
    // Refresh ScrollTrigger when filter changes (layout changes)
    scheduleRefresh();
    return () => window.removeEventListener('resize', updateEdges);
  }, [activeFilter, updateEdges]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.project');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  return (
    <section id="projects" tabIndex={-1} ref={projectsRef}>
      <h2 className="section-heading" data-reveal>Some Things I&apos;ve Built</h2>

      {/* Filter Tabs */}
      <div className="projects-filter" data-reveal>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
            data-filter={f.value}
            onClick={() => setActiveFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Project carousel (horizontal) */}
      <div className="projects-carousel" data-reveal>
        <button
          type="button"
          className="carousel-arrow prev"
          onClick={() => scrollByCard(-1)}
          disabled={edges.start}
          aria-label="Previous projects"
        >
          <i className="fas fa-chevron-left"></i>
        </button>

      <div className="projects-grid projects-track" ref={trackRef} onScroll={updateEdges}>
        {visible.map((p) => {
          const repoLive = repoMap[repoKeyFromUrl(p.github)];
          const live = p.demo ? { ...repoLive, homepage: p.demo } : repoLive;
          return (
            <div
              key={p.id}
              className="project project-clickable"
              data-cat={p.cat}
              onClick={() => setSelected(p)}
            >
              <div className="project-img">
                <img src={p.img} alt={p.alt} />
              </div>
              <div className="project-content">
                <div className="project-top">
                  <i className="far fa-folder folder-icon"></i>
                  <div className="project-links">
                    {live?.homepage && (
                      <a href={live.homepage} target="_blank" rel="noopener noreferrer" aria-label="Live demo" onClick={stop}>
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" onClick={stop}>
                      <i className="fab fa-github"></i>
                    </a>
                  </div>
                </div>
                <h3 className="project-title">{p.title}</h3>

                {repoLive && (
                  <div className="project-gh-meta">
                    {live.language && (
                      <span>
                        <i className="gh-dot" style={{ background: LANG_COLORS[live.language] || 'var(--accent)' }}></i>
                        {live.language}
                      </span>
                    )}
                    <span><i className="far fa-star"></i> {repoLive.stars}</span>
                    <span><i className="fas fa-code-branch"></i> {repoLive.forks}</span>
                    <span>Updated {timeAgo(repoLive.pushedAt)}</span>
                  </div>
                )}

                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-footer">
                  <button
                    type="button"
                    className="project-more-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(p);
                    }}
                    aria-label={`Open details for ${p.title}`}
                  >
                    More <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

        <button
          type="button"
          className="carousel-arrow next"
          onClick={() => scrollByCard(1)}
          disabled={edges.end}
          aria-label="Next projects"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      {/* Project details popup */}
      {selected && (
        <ProjectModal
          key={selected.id}
          project={selected}
          live={repoMap[repoKeyFromUrl(selected.github)]}
          demo={selected.demo}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
```

# src/features/github/GithubProvider.jsx

```jsx
import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for GitHub data loaded once from /github-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
const GithubContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Wrap your app with <GithubProvider> in main.jsx or App.jsx.
 */
export function GithubProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;
    fetch('/github-data.json', { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error('No snapshot');
        return res.json();
      })
      .then((data) => alive && setState({ data, loading: false, error: null }))
      .catch((err) => alive && setState({ data: null, loading: false, error: err.message }));
    return () => { alive = false; };
  }, []);

  return (
    <GithubContext.Provider value={state}>
      {children}
    </GithubContext.Provider>
  );
}

/**
 * Thin hook to read the shared GitHub data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useGithub() {
  const context = useContext(GithubContext);
  if (!context) {
    throw new Error('useGithub must be used within a GithubProvider');
  }
  return context;
}
```

# src/features/github/utils.js

```js
/**
 * Shared GitHub utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

import { timeAgo, formatGeneratedAt } from '../../utils/time';

export const GITHUB_USERNAME = 'Youssef-Errachid';

/** { owner, repo } from any GitHub URL (handles .git, /tree/master, /blob/...) */
export function repoFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return { owner, repo: repo.replace(/\.git$/, '') };
  } catch {
    return { owner: '', repo: '' };
  }
}

export function repoNameFromUrl(url) {
  return repoFromUrl(url).repo.toLowerCase();
}

/** Full "owner/repo" key (lowercase) matching repoMap from shape.mjs */
export function repoKeyFromUrl(url) {
  const { owner, repo } = repoFromUrl(url);
  return `${owner}/${repo}`.toLowerCase();
}

export { timeAgo, formatGeneratedAt };

export const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  Dockerfile: '#384d54',
  Shell: '#89e051',
};

/** Get project details from snapshot */
export function getRepoDetails(projectDetails, owner, repo) {
  if (!projectDetails) return null;
  const key = `${owner}/${repo}`.toLowerCase();
  return projectDetails[key] || null;
}
```

# src/features/hackerrank/components/HackerRankSection.jsx

```jsx
import { useContext } from 'react';
import { HackerRankContext } from '../HackerRankProvider';
import { timeAgo, getStarIcons } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';
import { isValidUrl } from '../../../utils/url';

export default function HackerRankSection() {
  const { data, loading, error } = useContext(HackerRankContext);
  const hrRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="hackerrank" className="hr-section" ref={hrRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>HackerRank</h2>

      {loading && <HackerRankSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load HackerRank data — {error}</p>}

      {data && (
        <>
          {/* Profile header */}
          <div className="hr-profile" data-reveal>
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt={data.profile.name} className="hr-avatar" />
            )}
            <div className="hr-profile-info">
              <p className="hr-label">
                <span className="hr-live-dot"></span> {data.generatedAt ? `Updated ${timeAgo(data.generatedAt)}` : ''}
              </p>
              <h3 className="hr-name">@{data.profile.username}</h3>
              {data.profile.country && <p className="hr-country">{data.profile.country}</p>}
              {data.profile.level > 0 && <p className="hr-level">Level {data.profile.level}</p>}
            </div>
          </div>

          {/* Badges */}
          {data.badges?.length > 0 && (
            <div className="hr-badges" data-reveal>
              <p className="hr-subtitle">Badges</p>
              <div className="hr-badge-grid">
                {data.badges.map((badge) => (
                  <div key={badge.name} className="hr-badge">
                    <div className="hr-badge-info">
                      <span className="hr-badge-name">{badge.name}</span>
                      {badge.category && <span className="hr-badge-category">{badge.category}</span>}
                    </div>
                    <div className="hr-badge-stars">
                      {(() => {
                        const { full, empty } = getStarIcons(badge.stars, 5);
                        return [
                          ...Array(full).fill(0).map((_, i) => (
                            <i key={`f${i}`} className="fas fa-star filled"></i>
                          )),
                          ...Array(empty).fill(0).map((_, i) => (
                            <i key={`e${i}`} className="fas fa-star"></i>
                          )),
                        ];
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {data.certificates?.length > 0 && (
            <div className="hr-certificates" data-reveal>
              <p className="hr-subtitle">Certificates</p>
              <ul className="hr-cert-list">
                {data.certificates.map((cert) => (
                  <li key={cert.title} className="hr-cert-item">
                    {isValidUrl(cert.url) ? (
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="hr-cert-link">
                        <i className="fas fa-certificate"></i>
                        <span>{cert.title}</span>
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    ) : (
                      <span className="hr-cert-link">
                        <i className="fas fa-certificate"></i>
                        <span>{cert.title}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stats */}
          {data.stats && (
            <div className="hr-stats-section" data-reveal>
              <p className="hr-subtitle">Statistics</p>
              <div className="hr-stats-grid">
                {data.stats.level > 0 && (
                  <Stat value={data.stats.level} label="Level" />
                )}
                {data.stats.country && (
                  <Stat value={data.stats.country} label="Country" isText={true} />
                )}
                {data.stats.totalProblemsSolved > 0 && (
                  <Stat value={data.stats.totalProblemsSolved} label="Problems Solved" />
                )}
                {data.stats.totalSubmissions > 0 && (
                  <Stat value={data.stats.totalSubmissions} label="Total Submissions" />
                )}
              </div>
            </div>
          )}

          {/* Track scores */}
          {data.stats?.tracks && Object.keys(data.stats.tracks).length > 0 && (
            <div className="hr-tracks" data-reveal>
              <p className="hr-subtitle">Track Scores</p>
              <div className="hr-tracks-grid">
                {Object.entries(data.stats.tracks).map(([slug, track]) => {
                  const normalizedSlug = slug.replace(/_/g, '-');
                  return (
                    <a key={slug} href={`https://www.hackerrank.com/domains/${normalizedSlug}`} target="_blank" rel="noopener noreferrer" className="hr-track">
                      <span className="hr-track-name">{track.name || normalizedSlug}</span>
                      <div className="hr-track-meta">
                        {track.score !== undefined && <span><i className="fas fa-medal"></i> {track.score}</span>}
                        {track.rank > 0 && <span><i className="fas fa-ranking-star"></i> #{track.rank.toLocaleString()}</span>}
                        {track.level > 0 && <span><i className="fas fa-layer-group"></i> Level {track.level}</span>}
                        {track.solved > 0 && <span><i className="fas fa-check-circle"></i> {track.solved} solved</span>}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={SITE.links.hackerrank} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-hackerrank" style={{ marginRight: '10px' }}></i>View on HackerRank
        </a>
      </div>
    </section>
  );
}

function Stat({ value, label, isText = false }) {
  return (
    <div className="hr-stat">
      <span className="hr-stat-num">
        {isText ? value : typeof value === 'number' ? Number(value).toLocaleString() : value}
      </span>
      <span className="hr-stat-label">{label}</span>
    </div>
  );
}

function HackerRankSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading HackerRank data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-badges">
        <p className="hr-subtitle">Badges</p>
        <div className="hr-badge-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}


```

# src/features/hackerrank/components/index.js

```js
export { default as HackerRankSection } from './HackerRankSection';
```

# src/features/hackerrank/HackerRankProvider.jsx

```jsx
import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for HackerRank data loaded once from /hackerrank-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const HackerRankContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the HackerRank API.
 */
export function HackerRankProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;
    
    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/hackerrank-data.json', { 
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch (err) {
        // Fallback: import manual JSON directly (data is already shaped at build time)
        try {
          const manual = await import('../../data/hackerrank.manual.json');
          const { shapeHackerRankData } = await import('./utils');
          const data = shapeHackerRankData({ manual: manual.default, api: null });
          if (alive) setState({ data, loading: false, error: null });
        } catch (err) {
          if (alive) setState({ data: null, loading: false, error: err.message });
        }
      }
    };

    loadSnapshot();
    return () => { alive = false; };
  }, []);

  return (
    <HackerRankContext.Provider value={state}>
      {children}
    </HackerRankContext.Provider>
  );
}

/**
 * Thin hook to read the shared HackerRank data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useHackerRank() {
  const context = useContext(HackerRankContext);
  if (!context) {
    throw new Error('useHackerRank must be used within a HackerRankProvider');
  }
  return context;
}
```

# src/features/hackerrank/utils.js

```js
/**
 * Shared HackerRank utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

import { timeAgo, formatGeneratedAt } from '../../utils/time';

export const HACKERRANK_USERNAME = 'yousseferrachid1';

export { timeAgo, formatGeneratedAt };

/** Get star icons for badge display */
export function getStarIcons(stars, maxStars = 5) {
  const full = Math.min(stars, maxStars);
  const empty = maxStars - full;
  return { full, empty };
}

/** Minimal shape for manual data (browser-compatible, no API merging) */
export function shapeHackerRankData({ manual, api = null }) {
  const profile = {
    username: manual.username,
    name: manual.profile?.name || '',
    country: manual.profile?.country || '',
    level: manual.profile?.level || 1,
    avatar: manual.profile?.avatar || '',
    url: manual.profileUrl || `https://www.hackerrank.com/profile/${manual.username}`,
  };

  // Badges: use manual only (no API in browser)
  const badges = (manual.badges || []).map(b => ({
    name: b.name,
    stars: b.stars || 0,
    category: b.category || 'General',
  }));

  // Certificates: ONLY from manual file
  const certificates = manual.certificates || [];

  // Stats: use manual only
  const manualStats = manual.stats || {};
  const trackStats = { ...manualStats.tracks };

  const stats = {
    level: manualStats.level || 1,
    country: manualStats.country || '',
    totalProblemsSolved: manualStats.totalProblemsSolved || 0,
    totalSubmissions: manualStats.totalSubmissions || 0,
    tracks: trackStats,
  };

  return {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile,
    badges,
    certificates,
    stats,
  };
}
```

# src/features/network/components/DeveloperModal.css

```css
/* ── Developer Modal ────────────────────────────────────────────────── */

.dm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(2, 12, 27, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  animation: dm-fade-in 0.2s ease-out;
}

@keyframes dm-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dm-dialog {
  position: relative;
  width: 100%;
  max-width: 720px;
  max-height: 90vh; /* Slightly larger to fit more content */
  background: var(--bg-secondary);
  border: 1px solid rgba(100, 255, 218, 0.15);
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(2, 12, 27, 0.6);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: dm-slide-up 0.25s ease-out;
}

@keyframes dm-slide-up {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Close button */
.dm-close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
}
.dm-close:hover {
  color: var(--bg-primary);
  background: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}
.dm-close:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Content layout — full height flex column */
.dm-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0; /* Critical for flex child scrolling */
  overflow: hidden;
}

/* Header — fixed height, no shrink */
.dm-header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px 24px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  flex-shrink: 0;
}

.dm-avatar {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 2px solid var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 600;
  color: var(--accent);
  line-height: 1;
}

.dm-identity {
  flex: 1;
  min-width: 0;
}

.dm-name {
  font-size: 22px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0 0 4px;
  line-height: 1.2;
}

.dm-role {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-dark);
  margin: 0 0 12px;
}

.dm-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.dm-availability {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
}
.dm-availability i {
  font-size: 6px;
  color: var(--accent);
}

.dm-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  background: var(--accent-tint);
  border: 1px solid rgba(100, 255, 218, 0.2);
  padding: 4px 10px;
  border-radius: 999px;
}
.dm-badge i {
  font-size: 10px;
}

/* Body — scrollable, fills remaining space */
.dm-body {
  flex: 1 1 auto;
  min-height: 0; /* Critical for scrolling to work */
  overflow-y: auto;
  padding: 24px;
}

/* Section base */
.dm-section {
  margin-bottom: 32px;
}
.dm-section:last-child {
  margin-bottom: 0;
}

.dm-section-title {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.dm-text {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-dark);
  margin: 0;
}

/* Focus areas grid */
.dm-focus-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
@media (max-width: 640px) {
  .dm-focus-grid {
    grid-template-columns: 1fr;
  }
}

.dm-focus-card {
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
  transition: var(--transition);
}
.dm-focus-card:hover {
  border-color: rgba(100, 255, 218, 0.2);
  box-shadow: 0 8px 24px rgba(100, 255, 218, 0.05);
}

.dm-focus-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0 0 8px;
  line-height: 1.3;
}

.dm-focus-text {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-dark);
  margin: 0;
}

/* Skills groups */
.dm-skills-groups {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dm-skill-group-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0 0 10px;
}

.dm-skill-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Projects */
.dm-projects-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dm-project-card {
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
  transition: var(--transition);
}
.dm-project-card:hover {
  border-color: rgba(100, 255, 218, 0.2);
  box-shadow: 0 8px 24px rgba(100, 255, 218, 0.05);
}

.dm-project-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.dm-project-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0;
  line-height: 1.3;
}

.dm-status {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
}
.dm-status--completed {
  background: rgba(100, 255, 218, 0.15);
  color: var(--accent);
  border: 1px solid rgba(100, 255, 218, 0.3);
}
.dm-status--in-development {
  background: rgba(255, 184, 0, 0.15);
  color: #ffb800;
  border: 1px solid rgba(255, 184, 0, 0.3);
}
.dm-status--planned {
  background: rgba(136, 146, 176, 0.15);
  color: var(--text-dark);
  border: 1px solid rgba(136, 146, 176, 0.3);
}

.dm-project-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-dark);
  margin: 0 0 12px;
}

.dm-project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Journey timeline */
.dm-journey {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-left: 20px;
  border-left: 2px solid var(--bg-tertiary);
  position: relative;
}

.dm-journey-item {
  position: relative;
  padding-left: 20px;
}

.dm-journey-item::before {
  content: '';
  position: absolute;
  left: -21px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid var(--bg-secondary);
  box-shadow: 0 0 0 2px var(--bg-tertiary);
}

.dm-journey-period {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  margin-bottom: 4px;
}

.dm-journey-content {
  background: rgba(10, 25, 47, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  padding: 16px;
}

.dm-journey-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0 0 6px;
}

.dm-journey-place {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-dark);
  margin: 0 0 6px;
}

.dm-journey-note {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-dark);
  margin: 0;
}

/* Currently building */
.dm-building-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dm-building-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: var(--text-dark);
  line-height: 1.5;
}
.dm-bullet {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  margin-top: 6px;
}

/* Footer — sticky at bottom */
.dm-footer {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  padding: 20px 24px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  flex-shrink: 0;
  background: rgba(10, 25, 47, 0.3);
}
@media (min-width: 640px) {
  .dm-footer {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.dm-coming-soon {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-dark);
  text-align: center;
  padding: 12px 20px;
  background: var(--bg-primary);
  border: 1px dashed rgba(100, 255, 218, 0.3);
  border-radius: 8px;
}
@media (min-width: 640px) {
  .dm-coming-soon {
    flex: 1;
    max-width: 300px;
  }
}

.dm-footer-social {
  display: flex;
  gap: 12px;
}

.dm-social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  font-size: 18px;
  transition: var(--transition);
}
.dm-social-btn:hover {
  color: var(--bg-primary);
  transform: translateY(-3px);
}
.dm-social-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.dm-social-btn:hover:has(.fa-github) {
  background: #24292F;
  border-color: #24292F;
  box-shadow: 0 8px 24px rgba(36, 41, 47, 0.4);
}
.dm-social-btn:hover:has(.fa-linkedin-in) {
  background: #0A66C2;
  border-color: #0A66C2;
  box-shadow: 0 8px 24px rgba(10, 102, 194, 0.4);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .dm-backdrop,
  .dm-dialog {
    animation: none !important;
  }
  .dm-backdrop {
    opacity: 1;
  }
  .dm-dialog {
    opacity: 1;
    transform: none;
  }
}

/* Mobile full-height sheet */
@media (max-width: 480px) {
  .dm-backdrop {
    padding: 0;
    align-items: flex-end;
  }
  .dm-dialog {
    max-height: 100vh;
    max-height: 100dvh;
    height: 100vh;
    height: 100dvh;
    border-radius: 16px 16px 0 0;
    animation: dm-slide-up-mobile 0.3s ease-out;
  }
  @keyframes dm-slide-up-mobile {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
  .dm-body {
    padding: 20px;
  }
  .dm-footer {
    padding: 16px 20px 20px;
  }
}

/* Tablet adjustments */
@media (max-width: 768px) and (min-width: 481px) {
  .dm-dialog {
    max-height: 90vh;
  }
}
```

# src/features/network/components/DeveloperModal.jsx

```jsx
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '../../../animations/gsap';
import { gsap, prefersReducedMotion } from '../../../animations/gsap';
import { isValidUrl, getFirstName, warnMissingPortfolio } from '../utils';
import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import './DeveloperModal.css';

/**
 * Developer details modal — follows ProjectModal pattern.
 * Opens from "View details" button on the network card.
 * Accessible: role="dialog", aria-modal="true", focus trap, Escape/overlay/close button to close.
 * Animates with GSAP fade+scale (respects prefers-reduced-motion).
 */
export default function DeveloperModal({ developer, onClose }) {
  const dialogRef = useRef(null);
  const backdropRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousActiveElement = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Validate URLs once
  const validPortfolioUrl = isValidUrl(developer?.portfolioUrl);
  const validGithubUrl = isValidUrl(developer?.github);
  const validLinkedInUrl = isValidUrl(developer?.linkedin);

  // Dev warning for missing portfolio
  useEffect(() => {
    if (developer?.id && developer?.name && !validPortfolioUrl) {
      warnMissingPortfolio(developer.id, developer.name);
    }
  }, [developer?.id, developer?.name, validPortfolioUrl]);

  // GSAP animation for modal open/close
  useGSAP(
    () => {
      if (!dialogRef.current || !backdropRef.current || !mounted) return;
      const dialog = dialogRef.current;
      const backdrop = backdropRef.current;

      if (prefersReducedMotion()) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(dialog, { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.from(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.out' })
        .from(dialog, { scale: 0.95, opacity: 0, duration: 0.25, ease: 'power2.out' }, '-=0.15');

      return () => {
        tl.kill();
      };
    },
    { scope: dialogRef, dependencies: [mounted] }
  );

  // Focus management, scroll lock, Escape key
  useEffect(() => {
    if (!mounted) return;

    previousActiveElement.current = document.activeElement;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      // Focus trap: Tab/Shift+Tab within modal
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button initially
    setTimeout(() => closeBtnRef.current?.focus(), 50);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      // Return focus to the trigger button
      previousActiveElement.current?.focus?.();
    };
  }, [mounted, onClose]);

  // Render after mount to allow animation
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !developer) return null;

  const details = developer.details || {};
  const firstName = getFirstName(developer.name);

  const modalContent = (
    <div className="dm-backdrop" onClick={onClose} role="presentation" ref={backdropRef}>
      <div
        ref={dialogRef}
        className="dm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          className="dm-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <i className="fas fa-times" aria-hidden="true" />
        </button>

        <div className="dm-content">
          {/* Header */}
          <div className="dm-header">
            <div className="dm-avatar" aria-hidden="true">
              <span>{developer.name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)}</span>
            </div>
            <div className="dm-identity">
              <h2 id="dm-title" className="dm-name">{developer.name}</h2>
              {developer.role && <p className="dm-role">{developer.role}</p>}
              <div className="dm-meta">
                {details.availability && (
                  <span className="dm-availability">
                    <i className="fas fa-circle" aria-hidden="true" />
                    {details.availability}
                  </span>
                )}
                {developer.sharedSchool && developer.school && (
                  <span className="dm-badge">
                    <i className="fas fa-graduation-cap" aria-hidden="true" />
                    Same school: {developer.school}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Body — scrollable */}
          <div className="dm-body">
            {/* About */}
            {details.about && (
              <section className="dm-section" aria-labelledby="dm-about-title">
                <h3 id="dm-about-title" className="dm-section-title">About</h3>
                <p className="dm-text">{details.about}</p>
              </section>
            )}

            {/* What he builds — focusAreas */}
            {Array.isArray(details.focusAreas) && details.focusAreas.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-focus-title">
                <h3 id="dm-focus-title" className="dm-section-title">What he builds</h3>
                <div className="dm-focus-grid">
                  {details.focusAreas.map((area, idx) => (
                    <article key={idx} className="dm-focus-card">
                      <h4 className="dm-focus-title">{area.title}</h4>
                      <p className="dm-focus-text">{area.text}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Skills — skillGroups */}
            {Array.isArray(details.skillGroups) && details.skillGroups.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-skills-title">
                <h3 id="dm-skills-title" className="dm-section-title">Skills</h3>
                <div className="dm-skills-groups">
                  {details.skillGroups.map((sg, idx) => (
                    <div key={idx} className="dm-skill-group">
                      <h4 className="dm-skill-group-title">{sg.group}</h4>
                      <div className="dm-skill-chips">
                        {Array.isArray(sg.items) && sg.items.map((skill) => (
                          <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {Array.isArray(details.projects) && details.projects.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-projects-title">
                <h3 id="dm-projects-title" className="dm-section-title">Projects</h3>
                <div className="dm-projects-grid">
                  {details.projects.map((proj, idx) => (
                    <article key={idx} className="dm-project-card">
                      <div className="dm-project-header">
                        <h4 className="dm-project-name">{proj.name}</h4>
                        {proj.status && (
                          <span className={`dm-status dm-status--${proj.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {proj.status}
                          </span>
                        )}
                      </div>
                      <p className="dm-project-desc">{proj.description}</p>
                      {Array.isArray(proj.stack) && proj.stack.length > 0 && (
                        <div className="dm-project-stack">
                          {proj.stack.map((tech) => (
                            <span key={tech} className="skill-tag">{tech}</span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Journey — vertical timeline */}
            {Array.isArray(details.journey) && details.journey.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-journey-title">
                <h3 id="dm-journey-title" className="dm-section-title">Journey</h3>
                <div className="dm-journey">
                  {details.journey.map((item, idx) => (
                    <div key={idx} className="dm-journey-item">
                      {item.period && (
                        <div className="dm-journey-period">{item.period}</div>
                      )}
                      <div className="dm-journey-content">
                        {item.title && <h4 className="dm-journey-title">{item.title}</h4>}
                        {item.place && <p className="dm-journey-place">{item.place}</p>}
                        {item.note && <p className="dm-journey-note">{item.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Currently building */}
            {Array.isArray(developer.currentlyBuilding) && developer.currentlyBuilding.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-building-title">
                <h3 id="dm-building-title" className="dm-section-title">Currently building</h3>
                <ul className="dm-building-list">
                  {developer.currentlyBuilding.map((item, idx) => (
                    <li key={idx}>
                      <span className="dm-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Footer — sticky actions */}
          <div className="dm-footer">
            {validPortfolioUrl ? (
              <a
                href={developer.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-fill"
                aria-label={`Visit ${firstName}'s portfolio`}
              >
                <i className="fas fa-external-link-alt" aria-hidden="true" style={{ marginRight: '8px' }} />
                Visit {firstName}'s portfolio
              </a>
            ) : (
              <span className="dm-coming-soon">Portfolio link coming soon</span>
            )}

            <div className="dm-footer-social">
              {validGithubUrl && (
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-social-btn"
                  aria-label={`${developer.name} on GitHub`}
                >
                  <i className="fab fa-github" aria-hidden="true" />
                </a>
              )}
              {validLinkedInUrl && (
                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-social-btn"
                  aria-label={`${developer.name} on LinkedIn`}
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(
    <SectionErrorBoundary
      fallback={
        <div className="dm-backdrop" onClick={onClose}>
          <div className="dm-dialog" role="dialog" aria-modal="true">
            <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dark)' }}>
              Unable to load developer details.
            </p>
          </div>
        </div>
      }
    >
      {modalContent}
    </SectionErrorBoundary>,
    document.body
  );
}
```

# src/features/network/components/index.js

```js
export { default as NetworkSection } from './NetworkSection';
```

# src/features/network/components/NetworkSection.css

```css
/* ── Developer Network Section ──────────────────────────────────────── */

#network {
  max-width: 1000px;
  margin: 0 auto;
  padding: 100px 0;
}
@media (max-width: 768px) {
  #network {
    padding: 80px 0;
  }
}

/* Intro text */
.network-intro {
  margin-bottom: 40px;
}

/* Grid: 1 col on mobile, up to 2 cols on desktop (≥768px), centered for single card.
   align-items: stretch makes all cards equal height. */
.network-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
  align-items: stretch;
  justify-items: center;
  max-width: 1120px; /* 2 * 560px for two cards side by side */
  margin: 0 auto;
  width: 100%;
}
@media (max-width: 768px) {
  .network-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

/* Card — matches skill-card style, flex column for sticky bottom actions */
.network-card {
  width: 100%;
  max-width: 560px;
  background: rgba(17, 34, 64, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 32px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 8px 32px 0 rgba(2, 12, 27, 0.37);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
}
.network-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(100, 255, 218, 0.1);
  border-color: rgba(100, 255, 218, 0.3);
}
.network-card:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Card header: avatar + identity */
.network-card__header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;
}

/* Avatar circle with initials + teal ring (matches navbar avatar) */
.network-avatar {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 2px solid var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
  color: var(--accent);
  line-height: 1;
}

.network-card__identity {
  flex: 1;
  min-width: 0;
}

.network-card__name {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-light);
  margin: 0 0 4px;
  line-height: 1.2;
}

.network-card__role {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-dark);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Bio */
.network-card__bio {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-dark);
  margin: 0 0 20px;
}

/* Currently building list */
.network-card__building {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.network-card__building li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: var(--text-dark);
  line-height: 1.5;
}
.network-card__bullet {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  margin-top: 6px;
}

/* Skills chips — reuse .skill-tag from index.css */
.network-card__skills {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 10px;
  margin-bottom: 20px;
}

/* Overflow skill chip (+N) */
.skill-tag--overflow {
  background: var(--accent-tint);
  border: 1px solid rgba(100, 255, 218, 0.2);
  color: var(--accent);
  cursor: default;
}
.skill-tag--overflow:hover {
  transform: none;
  box-shadow: none;
}

/* Same school badge (sharedSchool: true) */
.network-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  background: var(--accent-tint);
  border: 1px solid rgba(100, 255, 218, 0.2);
  padding: 6px 12px;
  border-radius: 999px;
  margin-bottom: 20px;
  width: fit-content;
}
.network-card__badge i {
  font-size: 11px;
}

/* School line (sharedSchool: false) — plain small line with icon */
.network-card__school {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-dark);
  margin-bottom: 20px;
}
.network-card__school i {
  font-size: 11px;
  color: var(--accent);
}

/* Actions row: primary buttons (portfolio, view details) + social icon buttons — pinned to bottom via margin-top: auto on .network-card__actions */
.network-card__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  flex-wrap: wrap;
}

/* Primary action buttons (portfolio, view details) */
.network-card__primary-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* Social icon buttons */
.network-card__social {
  display: flex;
  gap: 12px;
}
.network-social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  font-size: 16px;
  transition: var(--transition);
}
.network-social-btn:hover {
  color: var(--bg-primary);
  transform: translateY(-3px);
}
.network-social-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Brand-specific hover colors for social buttons */
.network-social-btn:hover:has(.fa-github) {
  background: #24292F;
  border-color: #24292F;
  box-shadow: 0 8px 24px rgba(36, 41, 47, 0.4);
}
.network-social-btn:hover:has(.fa-linkedin-in) {
  background: #0A66C2;
  border-color: #0A66C2;
  box-shadow: 0 8px 24px rgba(10, 102, 194, 0.4);
}

/* Ensure btn-fill from index.css works for primary button */
/* The .btn-fill class is already defined in index.css */
```

# src/features/network/components/NetworkSection.jsx

```jsx
import { useState } from 'react';
import networkData from '../../../data/network.manual.json';
import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import { useReveal } from '../../../hooks/useReveal';
import { isValidUrl } from '../utils';
import DeveloperModal from './DeveloperModal';
import './NetworkSection.css';

/**
 * Developer Network section — showcases developers from my circle.
 * Each card displays: avatar with initials, name, role, bio, currently building list,
 * skills as chips (max 8 + "+N" overflow), school info (badge if shared, plain line otherwise),
 * and action buttons (portfolio, GitHub, LinkedIn — hidden when URLs empty).
 * "View details" button opens a modal with full profile.
 * All data comes from network.manual.json — no external fetches, no images.
 */
export default function NetworkSection() {
  const { intro, developers = [] } = networkData;
  const networkRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });
  const [openModal, setOpenModal] = useState(null);

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderSkills = (skills) => {
    if (!Array.isArray(skills) || skills.length === 0) return null;
    const MAX_VISIBLE = 8;
    const visible = skills.slice(0, MAX_VISIBLE);
    const hidden = skills.slice(MAX_VISIBLE);
    return (
      <div className="network-card__skills">
        {visible.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
        {hidden.length > 0 && (
          <span
            className="skill-tag skill-tag--overflow"
            title={hidden.join(', ')}
            aria-label={`${hidden.length} more skills: ${hidden.join(', ')}`}
          >
            +{hidden.length}
          </span>
        )}
      </div>
    );
  };

  const renderSchool = (dev) => {
    if (!dev.school) return null;
    if (dev.sharedSchool) {
      return (
        <div className="network-card__badge">
          <i className="fas fa-graduation-cap" aria-hidden="true" />
          <span>Same school: {dev.school}</span>
        </div>
      );
    }
    return (
      <div className="network-card__school">
        <i className="fas fa-graduation-cap" aria-hidden="true" />
        <span>{dev.school}</span>
      </div>
    );
  };

  const handleOpenDetails = (dev) => {
    if (dev.details) {
      setOpenModal(dev);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  return (
    <SectionErrorBoundary fallback={<section id="network" className="error-fallback" tabIndex={-1} style={{ padding: '40px 20px', textAlign: 'center' }}><p style={{ color: 'var(--text-dark)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>Unable to load Developer Network section.</p></section>}>
      <section id="network" tabIndex={-1} ref={networkRef}>
        <h2 className="section-heading" data-reveal>Developer Network</h2>

        {intro && (
          <p className="network-intro" data-reveal style={{
            fontSize: '16px',
            color: 'var(--text-dark)',
            marginBottom: '40px',
            maxWidth: '700px',
            lineHeight: 1.7
          }}>
            {intro}
          </p>
        )}

        <div className="network-grid" data-reveal>
          {Array.isArray(developers) && developers.length > 0 && developers.map((dev) => (
            <article key={dev.id} className="network-card">
              <div className="network-card__header">
                <div className="network-avatar" aria-hidden="true">
                  <span>{getInitials(dev.name)}</span>
                </div>
                <div className="network-card__identity">
                  <h3 className="network-card__name">{dev.name}</h3>
                  {dev.role && (
                    <p className="network-card__role">{dev.role}</p>
                  )}
                </div>
              </div>

              {dev.bio && (
                <p className="network-card__bio">{dev.bio}</p>
              )}

              {Array.isArray(dev.currentlyBuilding) && dev.currentlyBuilding.length > 0 && (
                <ul className="network-card__building">
                  {dev.currentlyBuilding.map((item, idx) => (
                    <li key={idx}>
                      <span className="network-card__bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {renderSkills(dev.skills)}

              {renderSchool(dev)}

              <div className="network-card__actions">
                {dev.portfolioUrl && dev.portfolioUrl.trim() && isValidUrl(dev.portfolioUrl) && (
                  <a
                    href={dev.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-fill"
                    aria-label={`Visit ${dev.name}'s portfolio`}
                  >
                    <i className="fas fa-external-link-alt" aria-hidden="true" style={{ marginRight: '8px' }} />
                    Visit portfolio
                  </a>
                )}

                {dev.details && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => handleOpenDetails(dev)}
                    aria-label={`View ${dev.name}'s detailed profile`}
                  >
                    <i className="fas fa-info-circle" aria-hidden="true" style={{ marginRight: '8px' }} />
                    View details
                  </button>
                )}

                <div className="network-card__social">
                  {dev.github && dev.github.trim() && isValidUrl(dev.github) && (
                    <a
                      href={dev.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="network-social-btn"
                      aria-label={`${dev.name} on GitHub`}
                    >
                      <i className="fab fa-github" aria-hidden="true" />
                    </a>
                  )}

                  {dev.linkedin && dev.linkedin.trim() && isValidUrl(dev.linkedin) && (
                    <a
                      href={dev.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="network-social-btn"
                      aria-label={`${dev.name} on LinkedIn`}
                    >
                      <i className="fab fa-linkedin-in" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {openModal && (
        <DeveloperModal developer={openModal} onClose={handleCloseModal} />
      )}
    </SectionErrorBoundary>
  );
}
```

# src/features/network/utils.js

```js
/**
 * Utility functions for the Developer Network feature.
 */

export { isValidUrl } from '../../utils/url';

/**
 * Gets the first name from a full name.
 * @param {string} name - Full name
 * @returns {string} First name
 */
export function getFirstName(name) {
  if (!name) return '';
  return name.split(' ')[0];
}

/**
 * Development-only warning for missing portfolio URLs.
 * Warns once per developer ID.
 * @param {string} devId - Developer ID
 * @param {string} devName - Developer name
 */
const warnedDevs = new Set();
export function warnMissingPortfolio(devId, devName) {
  if (!import.meta.env.DEV) return;
  if (warnedDevs.has(devId)) return;
  warnedDevs.add(devId);
  console.warn(`[Developer Network] "${devName}" (${devId}) has no valid portfolioUrl. The modal will show "Portfolio link coming soon" instead of a button.`);
}
```

# src/features/profile-switcher/index.js

```js
export { default as ProfileSwitcher } from './ProfileSwitcher';
```

# src/features/profile-switcher/ProfileSwitcher.css

```css
/* ── Profile Switcher ──────────────────────────────────────────── */
.profile-switcher {
  margin-top: 60px;
  padding: 35px;
  background: rgba(17, 34, 64, 0.4);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: var(--transition);
}

.profile-switcher:hover {
  border-color: rgba(100, 255, 218, 0.25);
  box-shadow: 0 10px 40px rgba(100, 255, 218, 0.08);
}

/* Tab Navigation */
.profile-switcher-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--bg-tertiary) transparent;
  -webkit-overflow-scrolling: touch;
  /* Prevent wrapping, enable horizontal scroll on narrow screens */
  flex-wrap: nowrap;
}

.profile-switcher-tabs::-webkit-scrollbar {
  height: 6px;
}

.profile-switcher-tabs::-webkit-scrollbar-thumb {
  background: var(--bg-tertiary);
  border-radius: 3px;
}

.profile-switcher-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dark);
  background: var(--bg-tertiary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  cursor: pointer;
  transition: var(--transition);
  white-space: nowrap;
  flex-shrink: 0;
}

.profile-switcher-tab:hover {
  color: var(--text-light);
  background: var(--bg-secondary);
  border-color: rgba(100, 255, 218, 0.2);
}

.profile-switcher-tab.active {
  color: var(--bg-primary);
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 4px 16px rgba(100, 255, 218, 0.3);
}

.profile-switcher-tab i {
  font-size: 14px;
}

.profile-switcher-tab:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Panels */
.profile-switcher-panels {
  position: relative;
}

.profile-panel {
  animation: panel-fade 0.2s ease;
}

@keyframes panel-fade {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.profile-panel[hidden] {
  display: none;
}

/* Responsive */
@media (max-width: 600px) {
  .profile-switcher {
    padding: 22px;
  }
  .profile-switcher-tabs {
    gap: 6px;
    padding-bottom: 20px; /* extra space for scrollbar */
  }
  .profile-switcher-tab {
    padding: 8px 16px;
    font-size: 12px;
  }
}
```

# src/features/profile-switcher/ProfileSwitcher.jsx

```jsx
import { useState, useRef, useEffect } from 'react';
import { useGithub } from '../github/GithubProvider';
import GithubActivity from '../github/components/GithubActivity';
import { HackerRankSection } from '../hackerrank/components';
import { StackOverflowPanel } from '../stackoverflow/components';
import { DockerHubSection } from '../dockerhub/components';
import CoursesPanel from '../courses/components/CoursesPanel';
import { useReveal } from '../../hooks/useReveal';
import { scheduleRefresh } from '../../animations/gsap';
import './ProfileSwitcher.css';

export default function ProfileSwitcher() {
  const [activeTab, setActiveTab] = useState('github');
  const tabsRef = useRef(null);
  const github = useGithub();

  // Reveal for section heading and tabs
  const profilesRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  const tabs = ['github', 'hackerrank', 'stackoverflow', 'dockerhub', 'courses'];
  const tabLabels = {
    github: 'GitHub',
    hackerrank: 'HackerRank',
    stackoverflow: 'Stack Overflow',
    dockerhub: 'Docker Hub',
    courses: 'Courses',
  };
  const tabIcons = {
    github: 'fab fa-github',
    hackerrank: 'fab fa-hackerrank',
    stackoverflow: 'fab fa-stack-overflow',
    dockerhub: 'fab fa-docker',
    courses: 'fas fa-graduation-cap',
  };

  // Scroll active tab into view on narrow screens
  useEffect(() => {
    if (tabsRef.current) {
      const activeTabEl = tabsRef.current.querySelector(`[data-tab="${activeTab}"]`);
      if (activeTabEl) {
        activeTabEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeTab]);

  // Keyboard navigation for tabs
  const handleKeyDown = (e) => {
    const currentIndex = tabs.indexOf(activeTab);
    let newIndex = currentIndex;
    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveTab(tabs[newIndex]);
    tabsRef.current?.querySelector(`[data-tab="${tabs[newIndex]}"]`)?.focus();
  };

  // Refresh ScrollTrigger when tab changes (panel content height changes)
  useEffect(() => {
    scheduleRefresh();
  }, [activeTab]);

  return (
    <section id="profiles" className="profile-switcher" tabIndex={-1} ref={profilesRef}>
      <h2 className="section-heading" data-reveal>Profiles</h2>
      <div className="profile-switcher-tabs" role="tablist" aria-label="Profile platforms" ref={tabsRef} onKeyDown={handleKeyDown} data-reveal>
        {tabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            data-tab={tab}
            aria-selected={activeTab === tab}
            aria-controls={`${tab}-panel`}
            id={`${tab}-tab`}
            className={`profile-switcher-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
            tabIndex={activeTab === tab ? 0 : -1}
          >
            <i className={tabIcons[tab]}></i>
            <span>{tabLabels[tab]}</span>
          </button>
        ))}
      </div>

      <div className="profile-switcher-panels" data-reveal>
        <div
          role="tabpanel"
          id="github-panel"
          aria-labelledby="github-tab"
          hidden={activeTab !== 'github'}
          className="profile-panel"
        >
          <GithubActivity github={{ data: github.data, loading: github.loading, error: github.error }} />
        </div>

        <div
          role="tabpanel"
          id="hackerrank-panel"
          aria-labelledby="hackerrank-tab"
          hidden={activeTab !== 'hackerrank'}
          className="profile-panel"
        >
          <HackerRankSection />
        </div>

        <div
          role="tabpanel"
          id="stackoverflow-panel"
          aria-labelledby="stackoverflow-tab"
          hidden={activeTab !== 'stackoverflow'}
          className="profile-panel"
        >
          <StackOverflowPanel />
        </div>

        <div
          role="tabpanel"
          id="dockerhub-panel"
          aria-labelledby="dockerhub-tab"
          hidden={activeTab !== 'dockerhub'}
          className="profile-panel"
        >
          <DockerHubSection />
        </div>

        <div
          role="tabpanel"
          id="courses-panel"
          aria-labelledby="courses-tab"
          hidden={activeTab !== 'courses'}
          className="profile-panel"
        >
          <CoursesPanel />
        </div>
      </div>
    </section>
  );
}
```

# src/features/stackoverflow/components/index.js

```js
export { default as StackOverflowPanel } from './StackOverflowPanel';
```

# src/features/stackoverflow/components/StackOverflowPanel.jsx

```jsx
import { useContext } from 'react';
import { StackOverflowContext } from '../StackOverflowProvider';
import { timeAgo, formatNumber, shouldShowReputation } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';

export default function StackOverflowPanel() {
  const { data, loading, error } = useContext(StackOverflowContext);
  const soRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="stackoverflow" className="hr-section" ref={soRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>Stack Overflow</h2>

      {loading && <StackOverflowSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load Stack Overflow data — {error}</p>}

      {data && (
        <>
          {/* Profile header */}
          <div className="hr-profile" data-reveal>
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt={data.profile.name} className="hr-avatar" />
            )}
            <div className="hr-profile-info">
              <p className="hr-label">
                <span className="hr-live-dot"></span> {data.generatedAt ? `Updated ${timeAgo(data.generatedAt)}` : ''}
              </p>
              <h3 className="hr-name">{data.profile.name}</h3>
              {data.profile.memberSince && (
                <p className="hr-country">Member since {new Date(data.profile.memberSince).getFullYear()}</p>
              )}
            </div>
          </div>

          {/* Reputation (only if >= MIN_REPUTATION_TO_SHOW) */}
          {shouldShowReputation(data.reputation) && (
            <div className="hr-reputation" data-reveal>
              <p className="hr-subtitle">Reputation</p>
              <div className="hr-stat-card">
                <span className="hr-stat-num">{formatNumber(data.reputation)}</span>
                <span className="hr-stat-label">Reputation</span>
              </div>
            </div>
          )}

          {/* Badges (only non-zero) */}
          {((data.badges?.gold || 0) + (data.badges?.silver || 0) + (data.badges?.bronze || 0)) > 0 && (
            <div className="hr-badges" data-reveal>
              <p className="hr-subtitle">Badges</p>
              <div className="hr-badge-row">
                {data.badges.gold > 0 && (
                  <BadgeChip color="gold" count={data.badges.gold} label="Gold" />
                )}
                {data.badges.silver > 0 && (
                  <BadgeChip color="silver" count={data.badges.silver} label="Silver" />
                )}
                {data.badges.bronze > 0 && (
                  <BadgeChip color="bronze" count={data.badges.bronze} label="Bronze" />
                )}
              </div>
            </div>
          )}

          {/* Answers count */}
          {data.answers > 0 && (
            <div className="hr-answers" data-reveal>
              <p className="hr-subtitle">Answers</p>
              <div className="hr-stat-card">
                <span className="hr-stat-num">{formatNumber(data.answers)}</span>
                <span className="hr-stat-label">Answers</span>
              </div>
            </div>
          )}

          {/* Top Tags */}
          {data.topTags?.length > 0 && (
            <div className="hr-tags" data-reveal>
              <p className="hr-subtitle">Top Tags</p>
              <div className="hr-tags-list">
                {data.topTags.map((tag) => (
                  <span key={tag.name} className="hr-tag-chip">
                    {tag.name} <em>{formatNumber(tag.count)}</em>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Top Posts */}
          {data.topPosts?.length > 0 && (
            <div className="hr-posts" data-reveal>
              <p className="hr-subtitle">Top Posts</p>
              <ul className="hr-post-list">
                {data.topPosts.map((post, idx) => (
                  <li key={`${post.link}-${idx}`} className="hr-post-item">
                    <a href={post.link} target="_blank" rel="noopener noreferrer" className="hr-post-link">
                      <span className="hr-post-title">{post.title}</span>
                      <span className="hr-post-meta">
                        <span className="hr-post-score">{formatNumber(post.score)}</span>
                        <span className={`hr-post-type ${post.isAnswer ? 'answer' : 'question'}`}>
                          {post.isAnswer ? 'Answer' : 'Question'}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Fallback: just show profile link if nothing else meaningful */}
          {!shouldShowReputation(data.reputation) &&
           ((data.badges?.gold || 0) + (data.badges?.silver || 0) + (data.badges?.bronze || 0)) === 0 &&
           data.answers === 0 &&
           data.topTags?.length === 0 &&
           data.topPosts?.length === 0 && (
            <p className="hr-empty" data-reveal>No public activity to display yet.</p>
          )}

        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={data?.profile?.link || SITE.links.stackoverflow} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-stack-overflow" style={{ marginRight: '10px' }}></i>View on Stack Overflow
        </a>
      </div>
    </section>
  );
}

function BadgeChip({ color, count, label }) {
  const colors = {
    gold: { bg: 'rgba(255, 215, 0, 0.15)', border: 'rgba(255, 215, 0, 0.4)', text: '#ffd700' },
    silver: { bg: 'rgba(192, 192, 192, 0.15)', border: 'rgba(192, 192, 192, 0.4)', text: '#c0c0c0' },
    bronze: { bg: 'rgba(205, 127, 50, 0.15)', border: 'rgba(205, 127, 50, 0.4)', text: '#cd7f32' },
  };
  const c = colors[color];
  return (
    <div
      className="hr-badge-chip"
      style={{
        background: c.bg,
        borderColor: c.border,
      }}
    >
      <span className="hr-badge-count" style={{ color: c.text }}>{count}</span>
      <span className="hr-badge-label">{label}</span>
    </div>
  );
}

function StackOverflowSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading Stack Overflow data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-badges">
        <p className="hr-subtitle">Badges</p>
        <div className="hr-badge-row">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

# src/features/stackoverflow/StackOverflowProvider.jsx

```jsx
import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Context for Stack Overflow data loaded once from /stackoverflow-data.json at startup.
 * No live API calls, no intervals, no refresh.
 */
export const StackOverflowContext = createContext(null);

/**
 * Provider that loads the static snapshot once and shares it via context.
 * Falls back to importing the manual JSON directly if the snapshot fails to load.
 * Never calls the Stack Exchange API.
 */
export function StackOverflowProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;

    // Try to load the build-time snapshot first
    const loadSnapshot = async () => {
      try {
        const res = await fetch('/stackoverflow-data.json', {
          headers: { Accept: 'application/json' },
          cache: 'no-cache'
        });
        if (!res.ok) throw new Error('No snapshot');
        const data = await res.json();
        if (alive) setState({ data, loading: false, error: null });
      } catch {
        // Fallback: import manual JSON directly (data is already shaped at build time)
        try {
          const manual = await import('../../data/stackoverflow.manual.json');
          const { shapeStackOverflowData } = await import('./utils');
          const data = shapeStackOverflowData({ manual: manual.default, api: null });
          if (alive) setState({ data, loading: false, error: null });
        } catch (err) {
          if (alive) setState({ data: null, loading: false, error: err.message });
        }
      }
    };

    loadSnapshot();
    return () => { alive = false; };
  }, []);

  return (
    <StackOverflowContext.Provider value={state}>
      {children}
    </StackOverflowContext.Provider>
  );
}

/**
 * Thin hook to read the shared Stack Overflow data.
 * No fetching, no intervals, no state of its own.
 * Returns { data, loading, error }
 */
export function useStackOverflow() {
  const context = useContext(StackOverflowContext);
  if (!context) {
    throw new Error('useStackOverflow must be used within a StackOverflowProvider');
  }
  return context;
}
```

# src/features/stackoverflow/utils.js

```js
/**
 * Client-side helpers for Stack Overflow UI.
 * Pure functions, no side effects, no fetching.
 */

import { timeAgo } from '../../utils/time';

export const MIN_REPUTATION_TO_SHOW = 50;
export const STACKOVERFLOW_USER_ID = '27313124';

export { timeAgo };

/**
 * Format a number with locale (e.g., 1234 → "1,234").
 */
export function formatNumber(n) {
  return Number.isFinite(n) ? n.toLocaleString() : '0';
}

/**
 * Check if we should show reputation tile.
 */
export function shouldShowReputation(reputation) {
  return reputation >= MIN_REPUTATION_TO_SHOW;
}

/**
 * Browser-safe shaper for Stack Overflow manual fallback.
 * Returns the same structure as defaultData in scripts/stackoverflow/shape.mjs.
 * Does NOT depend on any Node.js APIs.
 */
export function shapeStackOverflowData({ manual = null, api = null }) {
  // If API data is provided and valid, use it (but this is mainly for manual fallback)
  if (api?.profile?.items?.length) {
    // Note: The full API shaping logic is in scripts/stackoverflow/shape.mjs at build time.
    // This browser fallback only handles the manual case.
    console.warn('[stackoverflow] Browser fallback received API data but only manual shaping is implemented');
  }

  // Manual profile from src/data/stackoverflow.manual.json
  const manualProfile = manual || {
    id: STACKOVERFLOW_USER_ID,
    profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`,
    name: 'Youssef Errachid',
  };

  // Return the same structure as defaultData in shape.mjs
  return {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile: {
      id: manualProfile.id,
      name: manualProfile.name,
      link: manualProfile.profileUrl,
      avatar: '',
      memberSince: '',
    },
    reputation: 0,
    badges: { gold: 0, silver: 0, bronze: 0 },
    answers: 0,
    questions: 0,
    topTags: [],
    topPosts: [],
  };
}
```

# src/github.css

```css
/* ── GitHub live panel ───────────────────────────────────────── */
.gh-wrapper {
  margin-top: 60px;
  padding: 35px;
  background: rgba(17, 34, 64, 0.4);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: var(--transition);
}
.gh-wrapper:hover {
  border-color: rgba(100, 255, 218, 0.25);
  box-shadow: 0 10px 40px rgba(100, 255, 218, 0.08);
}

/* Profile */
.gh-profile {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.gh-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  object-fit: cover;
}
.gh-profile-info {
  flex: 1;
  min-width: 180px;
}
.gh-label {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 8px;
}
.gh-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  animation: gh-pulse 1.8s ease-in-out infinite;
}
@keyframes gh-pulse {
  50% { opacity: 0.3; }
}
.gh-name {
  font-size: 20px;
  margin: 4px 0;
}
.gh-bio {
  font-size: 14px;
  color: var(--text-dark);
}
.gh-stats {
  display: flex;
  gap: 12px;
}
.gh-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 78px;
  padding: 12px 10px;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}
.gh-stat-num {
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
}
.gh-stat-label {
  font-size: 12px;
  color: var(--text-light);
}

/* Languages */
.gh-langs {
  margin-top: 28px;
}
/* Repos */
.gh-subtitle {
  margin: 30px 0 15px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-dark);
  letter-spacing: 0.05em;
}
.gh-repos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
.gh-repo {
  display: flex;
  flex-direction: column;
  padding: 18px;
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  color: var(--text-light);
}
.gh-repo:hover {
  transform: translateY(-4px);
  border-color: rgba(100, 255, 218, 0.3);
}
.gh-repo-top {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--accent);
}
.gh-repo-name {
  font-weight: 600;
  color: var(--text-light);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gh-repo:hover .gh-repo-name {
  color: var(--accent);
}
.gh-repo-desc {
  margin: 10px 0 14px;
  font-size: 13px;
  color: var(--text-dark);
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.gh-repo-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
}
.gh-repo-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}
.gh-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}
.gh-updated {
  margin-left: auto;
}

.gh-cta {
  text-align: center;
  margin-top: 30px;
}
.gh-cta .btn {
  display: inline-flex;
  align-items: center;
}
.gh-error {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #ff5555;
  text-align: center;
}

/* Live badges on project cards */
.project-gh-meta {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
}
.project-gh-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}

/* Skeleton */
.gh-sk {
  background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-tertiary) 50%, var(--bg-secondary) 75%);
  background-size: 200% 100%;
  animation: gh-shimmer 1.4s infinite;
  border-radius: 8px;
}
@keyframes gh-shimmer {
  to { background-position: -200% 0; }
}
.gh-sk-row {
  display: flex;
  gap: 20px;
  align-items: center;
  margin-bottom: 30px;
}
.gh-sk-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
}
.gh-sk-line {
  height: 14px;
  margin: 8px 0;
}
.gh-sk-card {
  height: 120px;
}

@media (max-width: 600px) {
  .gh-wrapper {
    padding: 22px;
  }
  .gh-stats {
    width: 100%;
    justify-content: space-between;
  }
  .gh-stat {
    flex: 1;
  }
}

/* ── Hero: last push ─────────────────────────────────────────── */
.hero-activity {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
  padding: 8px 14px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-dark);
  background: rgba(17, 34, 64, 0.6);
  border: 1px solid rgba(100, 255, 218, 0.12);
  border-radius: 999px;
  animation: gh-fade-in 0.6s ease both;
}
.hero-activity strong {
  color: var(--text-light);
  font-weight: 600;
}
.hero-activity:hover {
  border-color: rgba(100, 255, 218, 0.4);
  color: var(--text-light);
}
.hero-activity:hover strong {
  color: var(--accent);
}
@keyframes gh-fade-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

/* ── Contribution heatmap ────────────────────────────────────── */
.gh-cal-wrap {
  --cell: 11px;
  margin-top: 28px;
}
.gh-cal-title strong {
  color: var(--accent);
}
.gh-cal-scroll {
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: thin;
}
.gh-cal-months,
.gh-cal {
  display: grid;
  column-gap: 3px;
  width: max-content;
}
.gh-cal {
  grid-template-rows: repeat(7, var(--cell));
  row-gap: 3px;
}
.gh-cal-months {
  margin-bottom: 4px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dark);
  height: 14px;
}
.gh-cal-months span {
  white-space: nowrap;
  overflow: visible;
}
.gh-cell {
  width: var(--cell);
  height: var(--cell);
  border-radius: 2px;
  display: inline-block;
}
.gh-cell.lvl-0 { background: var(--bg-tertiary); }
.gh-cell.lvl-1 { background: rgba(100, 255, 218, 0.25); }
.gh-cell.lvl-2 { background: rgba(100, 255, 218, 0.45); }
.gh-cell.lvl-3 { background: rgba(100, 255, 218, 0.7); }
.gh-cell.lvl-4 { background: var(--accent); }
.gh-cal-legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
}
.gh-cal-legend .gh-cell {
  margin: 0 1px;
}

/* ── Activity feed ───────────────────────────────────────────── */
.gh-feed ul {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gh-feed li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 14px;
  transition: var(--transition);
}
.gh-feed li:hover {
  background: rgba(100, 255, 218, 0.04);
}
.gh-feed-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--accent);
  background: var(--bg-primary);
  border: 1px solid rgba(100, 255, 218, 0.15);
}
.gh-feed-text {
  flex: 1;
  color: var(--text-dark);
  min-width: 0;
}
.gh-feed-text a {
  color: var(--text-light);
  font-weight: 500;
}
.gh-feed-text a:hover {
  color: var(--accent);
}
.gh-feed-time {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
}

/* ── Project details popup ───────────────────────────────────── */
.pm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(2, 12, 27, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  animation: pm-fade-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes pm-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.pm-dialog {
  position: relative;
  width: min(840px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
  border: 1px solid rgba(100, 255, 218, 0.12);
  border-radius: 20px;
  box-shadow: 
    0 0 0 1px rgba(100, 255, 218, 0.05) inset,
    0 40px 80px -20px rgba(2, 12, 27, 0.95),
    0 0 60px -10px rgba(100, 255, 218, 0.08);
  scrollbar-width: thin;
  animation: pm-slide-up 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes pm-slide-up {
  from { opacity: 0; transform: translateY(20px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.pm-close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(100, 255, 218, 0.15);
  background: rgba(10, 25, 47, 0.8);
  backdrop-filter: blur(8px);
  color: var(--text-light);
  font-size: 18px;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px -4px rgba(0, 0, 0, 0.4);
}
.pm-close:hover {
  background: var(--accent);
  color: var(--bg-primary);
  border-color: var(--accent);
  transform: scale(1.05) rotate(90deg);
  box-shadow: 0 8px 30px -8px rgba(100, 255, 218, 0.4);
}
.pm-img {
  position: relative;
  height: 280px;
  overflow: hidden;
  border-radius: 20px 20px 0 0;
  background: var(--bg-tertiary);
}
.pm-img::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(2, 12, 27, 0.9) 100%);
  pointer-events: none;
}
.pm-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.pm-dialog:hover .pm-img img {
  transform: scale(1.02);
}
.pm-body {
  padding: 32px 36px 40px;
  position: relative;
  z-index: 1;
}
.pm-header {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(100, 255, 218, 0.08);
}
.pm-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
  background: linear-gradient(135deg, var(--text-light) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.pm-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 13px;
  color: var(--text-dark);
}
.pm-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(100, 255, 218, 0.06);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 8px;
  font-family: var(--font-mono);
}
.pm-meta-item i {
  color: var(--accent);
  font-size: 12px;
}
.pm-desc {
  margin: 20px 0;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-muted);
}
.pm-section {
  margin-top: 32px;
  animation: pm-section-reveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.pm-section:nth-child(1) { animation-delay: 0.05s; }
.pm-section:nth-child(2) { animation-delay: 0.1s; }
.pm-section:nth-child(3) { animation-delay: 0.15s; }
.pm-section:nth-child(4) { animation-delay: 0.2s; }
.pm-section:nth-child(5) { animation-delay: 0.25s; }
.pm-section:nth-child(6) { animation-delay: 0.3s; }
@keyframes pm-section-reveal {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
.pm-section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.pm-section-title::before {
  content: '';
  width: 3px;
  height: 18px;
  background: linear-gradient(180deg, var(--accent), transparent);
  border-radius: 2px;
}
/* README content */
.pm-readme h1,
.pm-readme h2,
.pm-readme h3,
.pm-readme h4 {
  margin: 1.2em 0 0.6em;
  line-height: 1.3;
}
.pm-readme h1 { font-size: 22px; }
.pm-readme h2 { font-size: 18px; padding-bottom: 6px; border-bottom: 1px solid var(--bg-tertiary); }
.pm-readme h3 { font-size: 16px; }
.pm-readme > :first-child,
.pm-readme > :first-child > :first-child { margin-top: 0; }
.pm-readme p,
.pm-readme ul,
.pm-readme ol,
.pm-readme pre,
.pm-readme table,
.pm-readme blockquote {
  margin-bottom: 1em;
}
.pm-readme ul { list-style: disc; padding-left: 1.4em; }
.pm-readme ol { padding-left: 1.4em; }
.pm-readme li { margin: 0.2em 0; }
.pm-readme img { max-width: 100%; height: auto; border-radius: 6px; }
.pm-readme code {
  font-family: var(--font-mono);
  font-size: 12.5px;
  padding: 2px 6px;
  background: var(--bg-tertiary);
  border-radius: 4px;
  color: var(--text-light);
}
.pm-readme pre {
  padding: 14px;
  overflow-x: auto;
  background: var(--bg-secondary);
  border-radius: 8px;
}
.pm-readme pre code { padding: 0; background: none; }
.pm-readme blockquote {
  padding-left: 14px;
  border-left: 3px solid var(--accent);
}
.pm-readme table { border-collapse: collapse; display: block; overflow-x: auto; }
.pm-readme th,
.pm-readme td { padding: 6px 12px; border: 1px solid var(--bg-tertiary); }
.pm-readme a { color: var(--accent); }

@media (max-width: 600px) {
  .gh-feed-time { display: none; }
}

/* ── HackerRank Section ────────────────────────────────────────── */
.hr-section {
  margin-top: 60px;
  padding: 35px;
  background: rgba(17, 34, 64, 0.4);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: var(--transition);
}

.hr-section:hover {
  border-color: rgba(100, 255, 218, 0.25);
  box-shadow: 0 10px 40px rgba(100, 255, 218, 0.08);
}

/* Profile header */
.hr-profile {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 30px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.hr-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  object-fit: cover;
  background: var(--bg-tertiary);
}

.hr-profile-info {
  flex: 1;
  min-width: 180px;
}

.hr-label {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 8px;
}

.hr-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  animation: hr-pulse 1.8s ease-in-out infinite;
}

@keyframes hr-pulse {
  50% { opacity: 0.3; }
}

.hr-name {
  font-size: 20px;
  margin: 4px 0;
}

.hr-country {
  font-size: 14px;
  color: var(--text-dark);
}

.hr-level {
  font-size: 14px;
  color: var(--accent);
  font-family: var(--font-mono);
}

/* Badges */
.hr-badges {
  margin-top: 28px;
}

.hr-badge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.hr-badge {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: var(--transition);
}

.hr-badge:hover {
  transform: translateY(-4px);
  border-color: rgba(100, 255, 218, 0.3);
  box-shadow: 0 12px 24px -12px rgba(100, 255, 218, 0.3);
}

.hr-badge-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hr-badge-name {
  font-weight: 600;
  color: var(--text-light);
}

.hr-badge-category {
  font-size: 11px;
  font-family: var(--font-mono);
  color: var(--text-dark);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.hr-badge-stars {
  display: flex;
  gap: 2px;
}

.hr-badge-stars .filled {
  color: #ffd700;
}

.hr-badge-stars .fas.fa-star {
  color: rgba(255, 255, 255, 0.2);
}

/* Certificates */
.hr-certificates {
  margin-top: 28px;
}

.hr-cert-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hr-cert-item {
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: var(--transition);
}

.hr-cert-item:hover {
  border-color: rgba(100, 255, 218, 0.3);
  transform: translateY(-2px);
}

.hr-cert-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  color: var(--text-light);
  text-decoration: none;
}

.hr-cert-link i:first-child {
  color: var(--accent);
  font-size: 18px;
}

.hr-cert-link i:last-child {
  margin-left: auto;
  color: var(--text-dark);
}

.hr-cert-link:hover i:last-child {
  color: var(--accent);
}

/* Stats */
.hr-stats-section {
  margin-top: 28px;
}

.hr-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.hr-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 100px;
  padding: 20px 16px;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.hr-stat-num {
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 700;
  color: var(--accent);
}

.hr-stat-label {
  font-size: 12px;
  color: var(--text-light);
  text-align: center;
}

/* Track scores */
.hr-tracks {
  margin-top: 28px;
}

.hr-tracks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.hr-track {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  color: var(--text-light);
  text-decoration: none;
  transition: var(--transition);
}

.hr-track:hover {
  transform: translateY(-4px);
  border-color: rgba(100, 255, 218, 0.3);
  box-shadow: 0 12px 24px -12px rgba(100, 255, 218, 0.3);
}

.hr-track-name {
  font-weight: 600;
  color: var(--text-light);
  font-size: 16px;
}

.hr-track-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
}

.hr-track-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.hr-track-meta i {
  color: var(--accent);
}

.hr-cta {
  text-align: center;
  margin-top: 30px;
}

.hr-cta .btn {
  display: inline-flex;
  align-items: center;
}

/* Skeleton */
.hr-skeleton {
  padding: 35px;
}

.hr-skeleton .gh-sk-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
}

.hr-skeleton .gh-sk-line {
  height: 14px;
  margin: 8px 0;
}

.hr-skeleton .gh-sk-card {
  height: 120px;
}

@media (max-width: 600px) {
  .hr-section {
    padding: 22px;
  }
  .hr-profile {
    flex-direction: column;
    text-align: center;
  }
  .hr-badge-grid {
    grid-template-columns: 1fr;
  }
  .hr-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .hr-tracks-grid {
    grid-template-columns: 1fr;
  }
}

/* ── Stack Overflow Section (shared .hr-section base) ───────────── */
.hr-reputation {
  margin-top: 28px;
}

.hr-stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 100px;
  padding: 20px 16px;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.hr-answers {
  margin-top: 28px;
}

/* Badge chips */
.hr-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
}

.hr-badge-chip {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 24px;
  border-radius: 12px;
  border: 1px solid;
  transition: var(--transition);
  min-width: 80px;
}

.hr-badge-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px -8px currentColor;
}

.hr-badge-count {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
}

.hr-badge-label {
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.8;
}

/* Tags */
.hr-tags {
  margin-top: 28px;
}

.hr-tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}

.hr-tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(100, 255, 218, 0.08);
  border: 1px solid rgba(100, 255, 218, 0.2);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  transition: var(--transition);
}

.hr-tag-chip:hover {
  background: var(--accent);
  color: var(--bg-primary);
  border-color: var(--accent);
}

.hr-tag-chip em {
  font-style: normal;
  font-weight: 500;
  opacity: 0.7;
}

/* Posts */
.hr-posts {
  margin-top: 28px;
}

.hr-post-list {
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hr-post-item {
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: var(--transition);
}

.hr-post-item:hover {
  border-color: rgba(100, 255, 218, 0.3);
  transform: translateY(-2px);
}

.hr-post-link {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px;
  color: var(--text-light);
  text-decoration: none;
}

.hr-post-title {
  font-weight: 500;
  line-height: 1.4;
  color: var(--text-light);
}

.hr-post-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.hr-post-score {
  color: var(--accent);
  font-weight: 600;
}

.hr-post-type {
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.hr-post-type.answer {
  background: rgba(100, 255, 218, 0.15);
  color: var(--accent);
  border: 1px solid rgba(100, 255, 218, 0.3);
}

.hr-post-type.question {
  background: rgba(255, 180, 50, 0.15);
  color: #ffb432;
  border: 1px solid rgba(255, 180, 50, 0.3);
}

/* Empty state */
.hr-empty {
  margin-top: 28px;
  padding: 32px;
  text-align: center;
  color: var(--text-dark);
  font-family: var(--font-mono);
  font-size: 13px;
  background: rgba(10, 25, 47, 0.4);
  border: 1px dashed rgba(255, 255, 255, 0.08);
  border-radius: 12px;
}

/* Error */
.hr-error {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #ff5555;
  text-align: center;
  padding: 16px;
}

/* ── Projects: horizontal carousel ───────────────────────────── */
.projects-carousel {
  position: relative;
}
.projects-grid.projects-track {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: 4px;
  /* room so the hover lift + shadow aren't clipped */
  padding: 14px 4px 24px;
  margin: -14px -4px 0;
  scrollbar-width: thin;
  scrollbar-color: var(--bg-tertiary) transparent;
  -webkit-overflow-scrolling: touch;
}
.projects-track::-webkit-scrollbar {
  height: 6px;
}
.projects-track::-webkit-scrollbar-thumb {
  background: var(--bg-tertiary);
  border-radius: 6px;
}
.projects-track .project {
  flex: 0 0 340px;
  scroll-snap-align: start;
}
.carousel-arrow {
  position: absolute;
  top: 40%;
  z-index: 5;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(100, 255, 218, 0.35);
  background: rgba(10, 25, 47, 0.9);
  backdrop-filter: blur(6px);
  color: var(--accent);
  font-size: 15px;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 8px 24px rgba(2, 12, 27, 0.6);
}
.carousel-arrow.prev {
  left: -22px;
}
.carousel-arrow.next {
  right: -22px;
}
.carousel-arrow:hover:not(:disabled) {
  background: var(--accent);
  color: var(--bg-primary);
}
.carousel-arrow:disabled {
  opacity: 0;
  pointer-events: none;
}

@media (max-width: 1100px) {
  .carousel-arrow.prev { left: 4px; }
  .carousel-arrow.next { right: 4px; }
}
@media (max-width: 600px) {
  .projects-grid.projects-track {
    gap: 16px;
  }
  .projects-track .project {
    flex-basis: 82%; /* a peek of the next card hints that you can swipe */
  }
  .carousel-arrow {
    display: none; /* swipe on touch screens */
  }
}

/* ── Clickable project cards + "More" button ─────────────────── */
.project-clickable {
  cursor: pointer;
}
.project-clickable:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.project-clickable .project-title {
  transition: var(--transition);
}
.project-clickable:hover .project-title {
  color: var(--accent);
}
.project-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}
.project-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  background: var(--accent-tint);
  border: 1px solid rgba(100, 255, 218, 0.3);
  border-radius: 999px;
  cursor: pointer;
  transition: var(--transition);
}
.project-more-btn i {
  font-size: 10px;
  transition: transform 0.25s ease;
}
.project-more-btn:hover,
.project-clickable:hover .project-more-btn {
  background: var(--accent);
  color: var(--bg-primary);
}
.project-more-btn:hover i,
.project-clickable:hover .project-more-btn i {
  transform: rotate(90deg);
}

/* Popup: your own write-up */
.pm-text {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-muted);
}

/* Tech Stack */
.pm-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}
.pm-tech span {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: rgba(100, 255, 218, 0.08);
  border: 1px solid rgba(100, 255, 218, 0.15);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  font-weight: 500;
  transition: var(--transition);
}
.pm-tech span:hover {
  background: var(--accent);
  color: var(--bg-primary);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px -6px rgba(100, 255, 218, 0.4);
}

/* Features */
.pm-features {
  display: grid;
  gap: 10px;
}
.pm-features li {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 16px;
  background: rgba(100, 255, 218, 0.04);
  border: 1px solid rgba(100, 255, 218, 0.08);
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-light);
  transition: var(--transition);
}
.pm-features li:hover {
  background: rgba(100, 255, 218, 0.08);
  border-color: rgba(100, 255, 218, 0.2);
  transform: translateX(4px);
}
.pm-features i {
  color: var(--accent);
  font-size: 14px;
  margin-top: 2px;
  flex-shrink: 0;
}

/* Challenges */
.pm-challenges {
  padding: 18px 20px;
  background: rgba(255, 180, 50, 0.06);
  border: 1px solid rgba(255, 180, 50, 0.15);
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-muted);
  position: relative;
}
.pm-challenges::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #ffb432, transparent);
  border-radius: 3px 0 0 3px;
}

/* Screenshots Gallery */
.pm-shots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}
.pm-shot {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-tertiary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: var(--transition);
  cursor: zoom-in;
}
.pm-shot::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 50%, rgba(2, 12, 27, 0.7) 100%);
  opacity: 0;
  transition: var(--transition);
  z-index: 1;
  pointer-events: none;
}
.pm-shot:hover::before {
  opacity: 1;
}
.pm-shot:hover {
  transform: translateY(-4px) scale(1.01);
  border-color: rgba(100, 255, 218, 0.3);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
}
.pm-shot img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.pm-shot:hover img {
  transform: scale(1.05);
}
.pm-shot-label {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  padding: 8px 12px;
  background: rgba(10, 25, 47, 0.9);
  backdrop-filter: blur(8px);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  opacity: 0;
  transform: translateY(10px);
  transition: var(--transition);
  z-index: 2;
  pointer-events: none;
}
.pm-shot:hover .pm-shot-label {
  opacity: 1;
  transform: translateY(0);
}

/* Languages */
.gh-lang-bar {
  display: flex;
  height: 8px;
  border-radius: 4px;
  background: var(--bg-tertiary);
  overflow: hidden;
  gap: 2px;
  margin-bottom: 14px;
}
.gh-lang-bar span {
  display: block;
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.gh-lang-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-light);
}
.gh-lang-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  color: var(--text-light);
}
.gh-lang-legend i {
  width: 10px;
  height: 10px;
  border-radius: 2px;
  display: inline-block;
}
.gh-lang-legend em {
  color: var(--accent);
  font-style: normal;
}

/* Latest Commit */
.pm-commit {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  background: rgba(100, 255, 218, 0.04);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 12px;
  color: var(--text-light);
  font-size: 14px;
  line-height: 1.5;
  transition: var(--transition);
  text-decoration: none;
}
.pm-commit:hover {
  background: rgba(100, 255, 218, 0.08);
  border-color: rgba(100, 255, 218, 0.25);
  transform: translateX(4px);
  color: var(--text-light);
}
.pm-commit i {
  color: var(--accent);
  font-size: 18px;
  margin-top: 2px;
  flex-shrink: 0;
}
.pm-commit-msg {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.pm-commit-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-left: 12px;
  flex-shrink: 0;
}
.pm-commit code {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  background: rgba(100, 255, 218, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}
.pm-commit-time {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dark);
  white-space: nowrap;
}

/* README */
.pm-readme {
  max-height: 480px;
  overflow-y: auto;
  padding: 24px;
  background: var(--bg-primary);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-muted);
  scrollbar-width: thin;
  overflow-wrap: anywhere;
}

/* Actions */
.pm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid rgba(100, 255, 218, 0.08);
}
.pm-actions .btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  transition: var(--transition);
}
.pm-actions .btn-fill {
  background: linear-gradient(135deg, var(--accent), #00d4a3);
  color: var(--bg-primary);
  border: none;
}
.pm-actions .btn-fill:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px -8px rgba(100, 255, 218, 0.5);
}
.pm-actions .btn:not(.btn-fill) {
  background: transparent;
  color: var(--accent);
  border: 1px solid rgba(100, 255, 218, 0.3);
}
.pm-actions .btn:not(.btn-fill):hover {
  background: rgba(100, 255, 218, 0.1);
  border-color: var(--accent);
  transform: translateY(-2px);
}

/* Mobile */
@media (max-width: 600px) {
  .pm-backdrop { padding: 0; align-items: flex-end; }
  .pm-dialog { max-height: 92vh; border-radius: 20px 20px 0 0; }
  .pm-img { height: 200px; }
  .pm-body { padding: 24px 20px 32px; }
  .pm-title { font-size: 22px; }
  .pm-shots { grid-template-columns: 1fr; }
  .pm-meta { gap: 10px; }
  .pm-meta-item { padding: 5px 10px; font-size: 12px; }
  .pm-actions { flex-direction: column; }
  .pm-actions .btn { width: 100%; justify-content: center; }
}

/* Disable section counter for specific headings */
.section-heading--no-counter::before {
  content: none;
  counter-increment: none;
}
.section-heading--no-counter::after {
  content: none;
}

```

# src/hooks/useReveal.js

```js
import { useRef } from 'react';
import { useGSAP } from '../animations/gsap';
import { gsap, prefersReducedMotion, isMobile, scheduleRefresh } from '../animations/gsap';
import {
  ANIMATIONS_ENABLED,
  EASE,
  DURATION,
  STAGGER,
  REVEAL_START,
  REVEAL_DISTANCE_DESKTOP,
  REVEAL_DISTANCE_MOBILE,
  REDUCED_STAGGER,
  REDUCED_DISTANCE,
} from '../animations/config';

/**
 * Reveal animation hook — fade + rise for a container's children.
 * Usage: const ref = useReveal({ selector: '.child', stagger: 0.1, distance: 24 });
 *
 * @param {Object} options
 * @param {string} options.selector - CSS selector for children to animate (default: '[data-reveal]')
 * @param {number} options.stagger - Stagger delay between children (default: from config)
 * @param {number} options.distance - Y distance in px (default: responsive from config)
 * @param {string} options.start - ScrollTrigger start position (default: from config)
 * @param {boolean} options.once - Whether animation runs only once (default: true)
 * @param {Function} options.onComplete - Callback when all animations complete
 * @returns {React.RefObject} ref - Attach to the container element
 */
export function useReveal(options = {}) {
  const {
    selector = '[data-reveal]',
    stagger = STAGGER,
    distance,
    start = REVEAL_START,
    once = true,
    onComplete,
  } = options;

  const containerRef = useRef(null);

  // Resolve distance based on viewport and reduced motion
  const getDistance = () => {
    if (prefersReducedMotion()) return REDUCED_DISTANCE;
    if (distance !== undefined) return distance;
    return isMobile() ? REVEAL_DISTANCE_MOBILE : REVEAL_DISTANCE_DESKTOP;
  };

  const getStagger = () => (prefersReducedMotion() ? REDUCED_STAGGER : stagger);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !containerRef.current) return;
      if (prefersReducedMotion()) return;

      const container = containerRef.current;
      const children = container.querySelectorAll(selector);

      if (!children.length) return;

      // GSAP.from() with immediateRender handles the initial state
      gsap.from(children, {
        autoAlpha: 0,
        y: getDistance(),
        ease: EASE,
        duration: DURATION,
        stagger: getStagger(),
        scrollTrigger: {
          trigger: container,
          start,
          once,
        },
        immediateRender: true,
        clearProps: 'opacity,visibility,transform',
      });

      // Schedule refresh after fonts/images load
      scheduleRefresh();
    },
    { scope: containerRef }
  );

  return containerRef;
}

export default useReveal;
```

# src/hooks/useScrollHint.js

```js
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion, isMobile } from '../animations/gsap';
import {
  ANIMATIONS_ENABLED,
  SCROLL_HINT,
} from '../animations/config';

/**
 * Scroll hint animation hook — one-time subtle upward peek to reveal next section.
 * Similar to Instagram Reels first-time scroll hint.
 *
 * Waits 3 seconds after page load, then checks if user is still at Hero top.
 * If so, animates the main container upward to reveal About section, then returns.
 *
 * @param {Object} options
 * @param {React.RefObject} options.heroRef - Ref to the Hero section element (for bounds calculation and finding main)
 * @returns {void}
 */
export function useScrollHint({ heroRef }) {
  const hasShownRef = useRef(false);
  const tlRef = useRef(null);
  const delayedCallRef = useRef(null);
  const listenersAttachedRef = useRef(false);
  const mainElRef = useRef(null);

  // Find the main container from the hero section
  const findMainContainer = () => {
    if (mainElRef.current) return mainElRef.current;
    const hero = heroRef?.current;
    if (!hero) return null;
    // The .container.hero-grid is a child of the hero section, not an ancestor.
    // Walk down to find it.
    let el = hero.firstElementChild;
    while (el) {
      if (el.classList.contains('container')) {
        mainElRef.current = el;
        return el;
      }
      el = el.nextElementSibling;
    }
    return null;
  };

  // Find the ScrollTrigger for #about and play its animation
  const playAboutReveal = () => {
    const triggers = ScrollTrigger.getAll();
    const aboutTrigger = triggers.find(
      (t) => t.vars.trigger && t.vars.trigger.id === 'about'
    );
    if (aboutTrigger && aboutTrigger.animation) {
      // Play the reveal animation immediately (it will be at progress 0)
      aboutTrigger.animation.play();
    }
  };

  // Calculate the peek distance needed to reveal About heading
  const calculatePeekDistance = () => {
    const hero = heroRef.current;
    const about = document.getElementById('about');
    if (!hero || !about) return 0;

    const aboutHeading = about.querySelector('.section-heading');
    if (!aboutHeading) return 0;

    const headingTop = aboutHeading.getBoundingClientRect().top;
    const viewportHeight = window.innerHeight;

    // Distance from bottom of viewport to top of About heading
    // We need to move up so that headingTop becomes visible (above viewport bottom)
    // Add some extra padding (60px) so it's clearly visible
    const neededDistance = headingTop - viewportHeight + 60;

    // Clamp to sensible maximums
    const maxDistance = isMobile()
      ? SCROLL_HINT.MAX_DISTANCE_MOBILE
      : SCROLL_HINT.MAX_DISTANCE_DESKTOP;

    return Math.min(Math.max(neededDistance, SCROLL_HINT.MIN_PEEK_DISTANCE), maxDistance);
  };

  // Check if About content is already visible (skip hint)
  const isAboutAlreadyVisible = () => {
    const about = document.getElementById('about');
    if (!about) return false;
    const aboutRect = about.getBoundingClientRect();
    // If About's top is already in the viewport (or very close), skip
    return aboutRect.top < window.innerHeight * 0.9;
  };

  // Check if hero is still in view at top of page
  const isHeroAtTop = () => {
    const hero = heroRef.current;
    if (!hero) return false;
    const rect = hero.getBoundingClientRect();
    // Hero top should be at or near viewport top (within 10px)
    return rect.top >= -10 && rect.top <= window.innerHeight;
  };

  // Interrupt handler - called on any user interaction
  const handleInterrupt = () => {
    // Kill delayed call if still waiting
    if (delayedCallRef.current) {
      delayedCallRef.current.kill();
      delayedCallRef.current = null;
    }
    // Kill animation if running
    const tl = tlRef.current;
    if (tl && tl.isActive()) {
      tl.kill();
    }
    // Quick return to y: 0
    const main = mainElRef.current;
    if (main) {
      gsap.to(main, {
        y: 0,
        duration: SCROLL_HINT.INTERRUPT_RETURN_DURATION,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }
    hasShownRef.current = true;
    // Mark hint as shown for this session
    try {
      sessionStorage.setItem('scroll-hint-shown', 'true');
    } catch {
      // ignore (private browsing, etc.)
    }
    removeListeners();
  };

  const attachListeners = () => {
    if (listenersAttachedRef.current) return;
    window.addEventListener('wheel', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('touchstart', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('pointerdown', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('keydown', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('scroll', handleInterrupt, { passive: true, capture: true });
    listenersAttachedRef.current = true;
  };

  const removeListeners = () => {
    if (!listenersAttachedRef.current) return;
    window.removeEventListener('wheel', handleInterrupt, { capture: true });
    window.removeEventListener('touchstart', handleInterrupt, { capture: true });
    window.removeEventListener('pointerdown', handleInterrupt, { capture: true });
    window.removeEventListener('keydown', handleInterrupt, { capture: true });
    window.removeEventListener('scroll', handleInterrupt, { capture: true });
    listenersAttachedRef.current = false;
  };

  // The actual hint animation logic
  const startHint = () => {
    delayedCallRef.current = null;

    // Early exit if already shown
    if (hasShownRef.current) return;

    const main = findMainContainer();
    const hero = heroRef.current;
    if (!main || !hero) return;

    // Check conditions at the moment the delay ends
    if (window.location.hash || window.scrollY > 10 || isAboutAlreadyVisible() || !isHeroAtTop()) {
      return;
    }

    // Start the reveal animation for About immediately so it's visible during peek
    playAboutReveal();

    // Attach interrupt listeners for the animation duration
    attachListeners();

    // Calculate distance
    const distance = calculatePeekDistance();
    if (distance < SCROLL_HINT.MIN_PEEK_DISTANCE) {
      removeListeners();
      return;
    }

    // Build and play timeline immediately (no delay)
    const tl = gsap.timeline({
      onComplete: () => {
        hasShownRef.current = true;
        // Mark hint as shown for this session
        try {
          sessionStorage.setItem('scroll-hint-shown', 'true');
        } catch {
          // ignore (private browsing, etc.)
        }
        removeListeners();
        if (main) {
          gsap.set(main, { clearProps: 'transform' });
        }
      },
      onInterrupt: () => {
        removeListeners();
      },
    });

    tlRef.current = tl;

    // Upward peek
    tl.to(main, {
      y: -distance,
      duration: SCROLL_HINT.DURATION_UP,
      ease: SCROLL_HINT.EASE_UP,
    })
      // Tiny hold at the top
      .to({}, { duration: SCROLL_HINT.HOLD_DURATION })
      // Smooth return
      .to(main, {
        y: 0,
        duration: SCROLL_HINT.DURATION_DOWN,
        ease: SCROLL_HINT.EASE_DOWN,
      });
  };

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || prefersReducedMotion()) return;

      // Don't run if page loaded with hash (deep link to section)
      if (window.location.hash) return;

      // Don't run if already scrolled past hero
      if (window.scrollY > 10) return;

      // Check if hint was already shown this session
      let hintShownThisSession = false;
      try {
        hintShownThisSession = sessionStorage.getItem('scroll-hint-shown') === 'true';
      } catch {
        hintShownThisSession = false;
      }
      if (hintShownThisSession) return;

      // Schedule the hint to start after 3 seconds, but only after window 'load' fires
      // This ensures section-restore scroll from useSectionRestore has finished
      const scheduleHint = () => {
        delayedCallRef.current = gsap.delayedCall(SCROLL_HINT.DELAY_AFTER_REVEAL, startHint);
        attachListeners();
      };

      if (document.readyState === 'complete') {
        scheduleHint();
      } else {
        window.addEventListener('load', scheduleHint, { once: true });
      }

      // Cleanup on unmount / StrictMode double-mount
      return () => {
        // Kill delayed call if still pending
        if (delayedCallRef.current) {
          delayedCallRef.current.kill();
          delayedCallRef.current = null;
        }
        // Kill animation if running
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }
        removeListeners();
        // Remove load listener if still attached
        window.removeEventListener('load', scheduleHint);
        // Only clear transform if we're not in the middle of a user interrupt
        const main = mainElRef.current;
        if (main && !hasShownRef.current) {
          gsap.set(main, { clearProps: 'transform' });
        }
      };
    },
    { scope: heroRef, dependencies: [] }
  );
}

export default useScrollHint;
```

# src/hooks/useSectionRestore.js

```js
import { useEffect, useRef, useCallback } from 'react';
import { ScrollTrigger } from '../animations/gsap';

const STORAGE_KEY = 'last-section';

/**
 * Hook to handle section-based scroll restoration.
 * Replaces browser's pixel-based restoration with section-based restoration.
 * Call once at the app root (App.jsx).
 */
export function useSectionRestore({ activeSection }) {
  const secondScrollTimeoutRef = useRef(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  // Save current section to sessionStorage
  const saveSection = useCallback(() => {
    try {
      // Determine which section to save based on scroll position and activeSection
      let section;
      if (window.scrollY < 50) {
        section = 'hero';
      } else {
        // activeSection is like '#about', '#skills', etc.
        section = activeSection ? activeSection.replace('#', '') : 'hero';
      }
      sessionStorage.setItem(STORAGE_KEY, section);
    } catch {
      // ignore (private browsing, etc.)
    }
  }, [activeSection]);

  // Save on section change (activeSection updates)
  useEffect(() => {
    saveSection();
  }, [activeSection, saveSection]);

  // Save on page hide / unload
  useEffect(() => {
    const handlePageHide = () => saveSection();
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);
    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, [saveSection]);

  // Handle instant scroll to section on load
  useEffect(() => {
    // If there's a hash, let browser handle it
    if (window.location.hash) {
      return;
    }

    let lastSection;
    try {
      lastSection = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      lastSection = null;
    }

    // Default to hero if nothing saved
    const targetSection = lastSection || 'hero';

    const scrollToTarget = (behavior = 'instant') => {
      if (targetSection === 'hero') {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const targetEl = document.getElementById(targetSection);
      if (!targetEl) return;

      // Calculate header height
      const header = document.querySelector('header.site-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 136;

      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior });
    };

    let loadHandler = null;

    // Wait for layout to settle: window load + fonts ready + 2 rAF
    const waitForLayout = () => {
      return new Promise((resolve) => {
        const onReady = () => {
          requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
          });
        };

        if (document.readyState === 'complete') {
          document.fonts.ready.then(onReady);
        } else {
          loadHandler = () => {
            document.fonts.ready.then(onReady);
          };
          window.addEventListener('load', loadHandler);
        }
      });
    };

    // Cancel second scroll if user interacts after the first programmatic scroll
    const handleUserInteraction = () => {
      isScrollingRef.current = true;
      if (secondScrollTimeoutRef.current) {
        clearTimeout(secondScrollTimeoutRef.current);
        secondScrollTimeoutRef.current = null;
      }
    };

    waitForLayout().then(() => {
      scrollToTarget('instant');
      // Refresh ScrollTrigger after initial scroll
      ScrollTrigger.refresh();

      window.addEventListener('wheel', handleUserInteraction, { passive: true });
      window.addEventListener('touchstart', handleUserInteraction, { passive: true });
      window.addEventListener('keydown', handleUserInteraction, { passive: true });
      window.addEventListener('pointerdown', handleUserInteraction, { passive: true });

      // Second scroll 500ms later in case async data changed heights
      secondScrollTimeoutRef.current = setTimeout(() => {
        if (!isScrollingRef.current) {
          scrollToTarget('instant');
          ScrollTrigger.refresh();
        }
      }, 500);
    });

    return () => {
      if (secondScrollTimeoutRef.current) {
        clearTimeout(secondScrollTimeoutRef.current);
      }
      if (loadHandler) {
        window.removeEventListener('load', loadHandler);
      }
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('pointerdown', handleUserInteraction);
    };
  }, []); // Run once on mount
}

export default useSectionRestore;
```

# src/hooks/useTypewriter.js

```js
import { useState, useEffect, useRef } from 'react';

export const PHRASES = [
  'Building Digital Solutions.',
  'Crafting Robust Applications.',
  'Evolving Full-Stack Dev.',
  'Passionate Problem Solver.',
];

/**
 * Typewriter effect that cycles through PHRASES.
 * Returns the current displayed text string.
 * Mirrors the original typewriter loop from script.js.
 */
export function useTypewriter() {
  const [displayText, setDisplayText] = useState('');
  const stateRef = useRef({
    i: 0,
    j: 0,
    currentPhrase: [],
    isDeleting: false,
    isEnd: false,
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(PHRASES[0]);
      return;
    }

    let timeoutId;

    function loop() {
      const s = stateRef.current;
      s.isEnd = false;

      setDisplayText(s.currentPhrase.join(''));

      if (s.i < PHRASES.length) {
        if (!s.isDeleting && s.j <= PHRASES[s.i].length) {
          s.currentPhrase.push(PHRASES[s.i][s.j]);
          s.j++;
        }
        if (s.isDeleting && s.j <= PHRASES[s.i].length) {
          s.currentPhrase.pop();
          s.j--;
        }
        if (s.j === PHRASES[s.i].length) {
          s.isEnd = true;
          s.isDeleting = true;
        }
        if (s.isDeleting && s.j === 0) {
          s.currentPhrase = [];
          s.isDeleting = false;
          s.i++;
          if (s.i === PHRASES.length) s.i = 0;
        }
      }

      const spedUp = Math.random() * (80 - 50) + 50;
      const normalSpeed = Math.random() * (200 - 100) + 100;
      const time = s.isEnd ? 2000 : s.isDeleting ? spedUp : normalSpeed;
      timeoutId = setTimeout(loop, time);
    }

    loop();
    return () => clearTimeout(timeoutId);
  }, []);

  return displayText;
}

```

# src/index.css

```css
:root {
  /* Colors */
  --bg-primary: #0a192f;
  --bg-secondary: #112240;
  --bg-tertiary: #233554;
  --accent: #64ffda;
  --accent-tint: rgba(100, 255, 218, 0.1);
  --text-light: #ccd6f6;
  --text-dark: #8892b0;
  --text-muted: #93a3c8; /* WCAG AA (4.5:1) on --bg-primary */
  --white: #e6f1ff;

  /* Typography */
  --font-main: "Inter", sans-serif;
  --font-mono: "Fira Code", monospace;

  /* Transitions */
  --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

  /* Shadows */
  --shadow-sm: 0 4px 6px -1px rgba(2, 12, 27, 0.7);
  --shadow-md: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
  --shadow-lg: 0 20px 30px -15px rgba(2, 12, 27, 0.7);

  /* Spacing system (8px scale) */
  --space-6: 48px; /* 6 * 8px */
  --space-7: 56px; /* 7 * 8px (chosen for balanced spacing) */
  --space-8: 64px; /* 8 * 8px */

  /* Hero & sidebar spacing (use the 8px system above) */
  --side-spacing: var(
    --space-7
  ); /* distance from viewport edge to social/email */
  --hero-horizontal: var(
    --space-7
  ); /* horizontal padding for hero to balance content */
}

/* Base & Reset */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scrollbar-width: thin;
  scrollbar-color: var(--text-dark) var(--bg-primary);
  scroll-padding-top: 136px;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-dark);
  font-family: var(--font-main);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  padding-top: 136px; /* Fixed header height: top row (64px) + bottom row (72px) */
}

@media (max-width: 900px) {
  html {
    scroll-padding-top: 116px;
  }
  body {
    padding-top: 116px; /* Mobile header: top row (56px) + bottom row (60px) */
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--bg-primary);
}
::-webkit-scrollbar-thumb {
  background: var(--text-dark);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--text-light);
}

/* Typography */
h1,
h2,
h3,
h4,
h5,
h6 {
  color: var(--text-light);
  font-weight: 600;
  line-height: 1.1;
}
a {
  text-decoration: none;
  color: var(--accent);
  transition: var(--transition);
}
ul {
  list-style: none;
}

/* Layout */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  counter-reset: section;
}

section {
  padding: 100px 0;
  max-width: 1000px;
  margin: 0 auto;
}
section[tabindex="-1"]:focus {
  outline: none;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 768px) {
  section {
    padding: 80px 0;
  }
}

.section-heading {
  display: flex;
  align-items: center;
  position: relative;
  margin: 10px 0 40px;
  width: 100%;
  font-size: clamp(26px, 5vw, 32px);
  white-space: nowrap;
  color: var(--text-light);
  font-weight: 700;
}
.section-heading::before {
  content: "0" counter(section) ". ";
  counter-increment: section;
  font-family: var(--font-mono);
  font-size: clamp(16px, 3vw, 20px);
  color: var(--accent);
  margin-right: 10px;
  font-weight: 400;
}
.section-heading::after {
  content: "";
  display: block;
  height: 1px;
  width: 300px;
  background-color: var(--bg-tertiary);
  margin-left: 20px;
}

.section-subtitle {
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--text-dark);
  margin-bottom: 40px;
  letter-spacing: 0.05em;
}

/* Buttons */
.btn {
  color: var(--accent);
  background-color: transparent;
  border: 1px solid var(--accent);
  border-radius: 4px;
  padding: 1rem 1.75rem;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1;
  text-decoration: none;
  transition: var(--transition);
  display: inline-block;
  position: relative;
  overflow: hidden;
}
.btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--accent-tint);
  transform: translateY(100%);
  transition: transform 0.3s ease;
  z-index: -1;
}
.btn:hover::before {
  transform: translateY(0);
}
.btn:hover {
  color: var(--bg-primary);
  background-color: var(--accent);
  border-color: rgba(100, 255, 218, 0.8);
  box-shadow:
    0 0 0 1px rgba(100, 255, 218, 0.25),
    0 8px 24px rgba(100, 255, 218, 0.28);
  transform: translateY(-2px);
}
.btn-fill {
  background-color: var(--accent);
  color: var(--bg-primary);
  box-shadow: 0 0 10px rgba(100, 255, 218, 0.2);
}
.btn-fill:hover {
  background-color: transparent;
  color: var(--accent);
  border-color: rgba(100, 255, 218, 0.8);
  box-shadow:
    0 0 0 1px rgba(100, 255, 218, 0.25),
    0 8px 24px rgba(100, 255, 218, 0.28);
  transform: translateY(-2px);
}

/* Navbar styles moved to Header.css - old Navbar component removed */

/* Side Rails: Social icons (left) + Vertical email (right) */
.social-rail,
.email-rail {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  pointer-events: none;
}

.social-rail {
  left: 24px;
  bottom: 24px;
  transform: none;
}

.email-rail {
  right: 24px;
  bottom: 24px;
  transform: none;
}

.social-rail ul {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.social-rail a {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  font-size: 18px;
  transition: var(--transition);
}

.social-rail a:hover {
  color: var(--bg-primary);
  transform: translateY(-3px);
}

/* Brand-specific hover colors */
.social-rail li:nth-child(1) a:hover { /* X */
  background: #000000;
  border-color: #000000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}
.social-rail li:nth-child(2) a:hover { /* Instagram */
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  border-color: transparent;
  box-shadow: 0 8px 24px rgba(220, 39, 67, 0.4);
}
.social-rail li:nth-child(3) a:hover { /* YouTube */
  background: #FF0000;
  border-color: #FF0000;
  box-shadow: 0 8px 24px rgba(255, 0, 0, 0.4);
}
.social-rail li:nth-child(4) a:hover { /* Facebook */
  background: #1877F2;
  border-color: #1877F2;
  box-shadow: 0 8px 24px rgba(24, 119, 242, 0.4);
}
.social-rail li:nth-child(5) a:hover { /* WhatsApp */
  background: #25D366;
  border-color: #25D366;
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
}

.email-rail a {
  pointer-events: auto;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  color: var(--text-dark);
  text-decoration: none;
  transition: var(--transition);
  padding: 10px 0;
}

.email-rail a:hover {
  color: var(--accent);
}

.social-rail::after,
.email-rail::after {
  content: "";
  display: block;
  width: 1px;
  height: 90px;
  background-color: var(--text-dark);
  margin: 20px auto 0;
}

@media (max-width: 1024px) {
  .social-rail,
  .email-rail {
    display: none;
  }
}

/* Hero Section */
#hero {
  min-height: calc(100vh - 136px); /* header height: top row (64px) + bottom row (72px) */
  display: flex;
  align-items: center;
  padding: 40px 0 80px;
  position: relative;
  /* Override global section styles */
  max-width: none;
  margin: 0;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 64px;
  align-items: center;
  width: 100%;
}

.hero-content {
  /* text column */
}

.hero-image-wrapper {
  /* image column */
}

/* Hero Typography */
.hero-eyebrow {
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 500;
  color: var(--accent);
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.hero-title {
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 700;
  line-height: 1.1;
  color: var(--text-light);
  margin: 0 0 8px;
}

.hero-subtitle {
  font-size: clamp(24px, 3.5vw, 40px);
  font-weight: 400;
  line-height: 1.2;
  color: var(--text-dark);
  margin: 0 0 24px;
  min-height: 1.2em; /* prevents layout shift during typing animation */
}

.typewriter-caret {
  color: var(--accent);
  animation: caret-blink 1s ease-in-out infinite;
}

@keyframes caret-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.hero-desc {
  font-size: 18px;
  line-height: 1.7;
  color: var(--text-light);
  max-width: 540px;
  margin: 0 0 32px;
  opacity: 1; /* full opacity for WCAG AA contrast */
}

/* Hero CTA Buttons */
.hero-cta {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.hero-cta .btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  font-size: 14px;
  height: auto;
}

.hero-cta .btn i {
  margin-left: 0;
}

/* Hero Image */
.hero-image-simple {
  position: relative;
  width: 100%;
  max-width: 420px;
  aspect-ratio: 1;
  border-radius: 18px;
  overflow: hidden;
  box-shadow:
    0 8px 40px rgba(2, 12, 27, 0.6),
    0 0 0 1px rgba(100, 255, 218, 0.12);
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;
  margin: 0 auto;
}

.hero-image-simple:hover {
  box-shadow:
    0 12px 50px rgba(2, 12, 27, 0.7),
    0 0 0 1px rgba(100, 255, 218, 0.25);
  transform: translateY(-4px);
}

.hero-img-clean {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.9) contrast(1.05);
  transition:
    filter 0.3s ease,
    transform 0.4s ease;
}

.hero-image-simple:hover .hero-img-clean {
  filter: saturate(1.05) contrast(1.05);
  transform: scale(1.03);
}

/* LastPush component spacing */
.last-push {
  margin-top: 32px;
}

/* Mobile Hero */
@media (max-width: 900px) {
  #hero {
    min-height: auto;
    padding: 60px 0 80px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero-desc {
    max-width: 100%;
  }

  .hero-cta {
    justify-content: center;
  }

  .hero-image-simple {
    max-width: 280px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: clamp(36px, 8vw, 48px);
  }

  .hero-subtitle {
    font-size: clamp(20px, 5vw, 28px);
  }

  .hero-desc {
    font-size: 16px;
  }

  .hero-cta .btn {
    width: 100%;
    justify-content: center;
  }
}

/* About Section */
.about-inner {
  display: block;
}
.about-text p {
  margin-bottom: 15px;
  font-size: 16px;
  color: var(--text-dark);
}
.about-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 30px;
}
.stat-item {
  background: rgba(17, 34, 64, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: var(--transition);
  box-shadow: 0 8px 32px 0 rgba(2, 12, 27, 0.37);
}
.stat-item:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow: 0 15px 40px rgba(100, 255, 218, 0.1);
}
.stat-num {
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  font-family: var(--font-mono);
}
.stat-text {
  font-size: 14px;
  color: var(--text-light);
}

/* Experience Timeline - Modern */
.timeline-modern {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  --line-height: 0%;
}

.timeline-modern::before {
  content: "";
  position: absolute;
  left: 28px;
  top: 0;
  height: var(--line-height, 100%);
  width: 3px;
  background: linear-gradient(180deg, var(--accent) 0%, #00d4aa 50%, var(--accent) 100%);
  background-size: 100% 200%;
  border-radius: 2px;
  animation: line-flow 3s ease-in-out infinite;
  z-index: 0;
}

@keyframes line-flow {
  0%, 100% { background-position: 0% 0%; }
  50% { background-position: 0% 100%; }
}

.timeline-item-modern {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding-left: 68px;
  margin-bottom: 48px;
  z-index: 1;
}

.timeline-marker {
  position: absolute;
  left: 0;
  top: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.timeline-icon-modern {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%);
  border: 2px solid var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 20px;
  box-shadow: 
    0 0 0 4px var(--bg-primary),
    0 8px 24px rgba(100, 255, 218, 0.15);
  transition: var(--transition);
}

.timeline-item-modern:hover .timeline-icon-modern {
  transform: scale(1.1);
  box-shadow: 
    0 0 0 4px var(--bg-primary),
    0 8px 32px rgba(100, 255, 218, 0.3),
    0 0 20px rgba(100, 255, 218, 0.4);
}

.timeline-icon-modern::before {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  opacity: 0;
  animation: icon-pulse 2s ease-out infinite;
}

@keyframes icon-pulse {
  0% { transform: scale(1); opacity: 0.5; }
  100% { transform: scale(1.3); opacity: 0; }
}

.current-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent);
  background: rgba(100, 255, 218, 0.1);
  padding: 2px 8px;
  border-radius: 100px;
  border: 1px solid var(--accent-tint);
  white-space: nowrap;
  animation: badge-blink 2s ease-in-out infinite;
}

@keyframes badge-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.timeline-card {
  flex: 1;
  background: rgba(17, 34, 64, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 28px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 
    0 8px 32px rgba(2, 12, 27, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.03);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.timeline-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), #00d4aa);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}

.timeline-item-modern:hover .timeline-card::before {
  transform: scaleX(1);
}

.timeline-item-modern:hover .timeline-card {
  transform: translateY(-4px);
  box-shadow: 
    0 20px 48px rgba(2, 12, 27, 0.5),
    0 0 0 1px var(--accent-tint),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.timeline-card-header {
  margin-bottom: 16px;
}

.timeline-date {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 0.02em;
  display: block;
  margin-bottom: 8px;
}

.timeline-title {
  font-size: 22px;
  color: var(--text-light);
  font-weight: 700;
  margin-bottom: 6px;
  line-height: 1.3;
}

.timeline-org {
  font-size: 15px;
  color: var(--text-dark);
  font-style: italic;
  line-height: 1.5;
}

.timeline-desc {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.7;
  margin-bottom: 18px;
}

.timeline-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.timeline-tag {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--text-muted);
  background: rgba(100, 255, 218, 0.08);
  border: 1px solid rgba(100, 255, 218, 0.2);
  padding: 4px 10px;
  border-radius: 6px;
  transition: var(--transition);
  cursor: default;
}

.timeline-tag:hover {
  color: var(--bg-primary);
  background: var(--accent);
  border-color: var(--accent);
  transform: translateY(-2px);
}

/* Mobile responsive */
@media (max-width: 768px) {
  .timeline-modern::before {
    left: 20px;
  }
  
  .timeline-item-modern {
    padding-left: 56px;
    gap: 16px;
    margin-bottom: 40px;
  }
  
  .timeline-icon-modern {
    width: 44px;
    height: 44px;
    font-size: 18px;
  }
  
  .timeline-card {
    padding: 20px;
  }
  
  .timeline-title {
    font-size: 18px;
  }
  
  .timeline-desc {
    font-size: 14px;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .timeline-modern::before,
  .timeline-icon-modern::before,
  .current-badge,
  .timeline-card::before {
    animation: none !important;
  }
  
  .timeline-modern::before {
    height: 100%;
    background: var(--bg-tertiary);
  }
  
  .timeline-icon-modern::before {
    display: none;
  }
}

/* Skills */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
.skill-card {
  background: rgba(17, 34, 64, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 30px 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  text-align: center;
  transition: var(--transition);
  box-shadow: 0 8px 32px 0 rgba(2, 12, 27, 0.37);
  position: relative;
  overflow: hidden;
}
.skill-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: width 0.3s;
}
.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(100, 255, 218, 0.1);
  border-color: rgba(100, 255, 218, 0.3);
}
.skill-card:hover::before {
  width: 100%;
}
.skill-icon {
  font-size: 40px;
  color: var(--accent);
  margin-bottom: 20px;
}
.skill-card h3 {
  margin-bottom: 15px;
  font-size: 18px;
}
.skill-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.skill-tag {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-light);
  background: var(--bg-primary);
  padding: 5px 10px;
  border-radius: 4px;
}

/* Projects */
.projects-filter {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 45px;
  background: rgba(17, 34, 64, 0.5);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 8px;
}
.filter-btn {
  background: none;
  border: none;
  color: var(--text-dark);
  font-family: var(--font-mono);
  font-size: 13px;
  cursor: pointer;
  transition: var(--transition);
  padding: 8px 20px;
  border-radius: 8px;
  letter-spacing: 0.02em;
}
.filter-btn:hover {
  color: var(--text-light);
  background: rgba(100, 255, 218, 0.05);
}
.filter-btn.active {
  color: var(--bg-primary);
  background: var(--accent);
  font-weight: 600;
  box-shadow: 0 0 15px rgba(100, 255, 218, 0.3);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}
.project {
  background: rgba(17, 34, 64, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 8px 32px 0 rgba(2, 12, 27, 0.37);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
}
.project:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(100, 255, 218, 0.1);
  border-color: rgba(100, 255, 218, 0.3);
}
.project-img {
  position: relative;
  height: 200px;
  overflow: hidden;
  background: var(--bg-tertiary);
}
.project-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: grayscale(60%);
  transition: filter 0.5s;
}
.project-img::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(100, 255, 218, 0.06);
  z-index: 1;
  transition: 0.5s;
  pointer-events: none;
}
.project:hover .project-img img {
  filter: grayscale(0%);
}
.project:hover .project-img::after {
  background: transparent;
}

.project-content {
  padding: 25px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.project-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.folder-icon {
  color: var(--accent);
  font-size: 24px;
}
.project-links {
  display: flex;
  gap: 15px;
}
.project-links a {
  color: var(--text-light);
  font-size: 20px;
}
.project-links a:hover {
  color: var(--accent);
}

.project-title {
  font-size: 20px;
  margin-bottom: 10px;
}
.project-desc {
  font-size: 14px;
  color: var(--text-dark);
  margin-bottom: 20px;
  flex-grow: 1;
}
.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-dark);
}

.desc-full {
  display: none;
}
.project-content.expanded .desc-full {
  display: inline;
}
.show-more-btn {
  background: none;
  border: none;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  padding: 5px 0;
  margin-bottom: 15px;
  transition: var(--transition);
}
.show-more-btn:hover {
  opacity: 0.7;
}

/* Projects GitHub CTA */
.projects-cta {
  text-align: center;
  margin-top: 60px;
  padding: 40px;
  background: rgba(17, 34, 64, 0.4);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  transition: var(--transition);
}
.projects-cta:hover {
  border-color: rgba(100, 255, 218, 0.25);
  box-shadow: 0 10px 40px rgba(100, 255, 218, 0.08);
}
.projects-cta p {
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--text-dark);
  margin-bottom: 20px;
  letter-spacing: 0.05em;
}
.projects-cta .btn {
  padding: 1rem 2rem;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* Contact */
#contact {
  max-width: 1100px;
  margin: 0 auto;
}

.contact-header {
  text-align: center;
  margin-bottom: 48px;
}

.contact-label {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: clamp(14px, 2vw, 16px);
  font-weight: 500;
  margin-bottom: 12px;
  letter-spacing: 0.05em;
}

.contact-title {
  font-size: clamp(36px, 4.5vw, 52px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.1;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 64px;
  align-items: start;
}

/* LEFT COLUMN - Info */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.contact-info-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-info-block:last-of-type {
  margin-top: 8px;
}

.contact-info-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--accent);
  font-weight: 700;
  font-size: clamp(18px, 2.5vw, 22px);
  font-family: var(--font-main);
  margin: 0;
}

.contact-info-heading i {
  font-size: 1.1em;
  flex-shrink: 0;
}

.contact-info-text {
  color: var(--text-dark);
  font-size: 16px;
  line-height: 1.7;
  margin: 0;
}

.contact-info-note {
  color: var(--text-light);
  font-weight: 700;
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

/* Contact List */
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.contact-list-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.contact-list-item i {
  color: var(--accent);
  font-size: 20px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-list-text {
  color: var(--text-dark);
  font-size: 15px;
  line-height: 1.6;
  word-break: break-word;
}

.contact-list-text a {
  color: inherit;
  text-decoration: none;
  transition: var(--transition);
}

.contact-list-text a:hover {
  color: var(--accent);
}

/* Availability */
.contact-availability {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-availability li {
  color: var(--accent);
  font-weight: 600;
  font-size: 15px;
  line-height: 1.6;
}

/* RIGHT COLUMN - Form */
.contact-form-wrapper {
  background: rgba(17, 34, 64, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 32px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 8px 32px 0 rgba(2, 12, 27, 0.37);
  position: relative;
  transition: var(--transition);
}

.contact-form-wrapper:hover {
  border-color: rgba(100, 255, 218, 0.2);
  box-shadow: 0 15px 40px rgba(100, 255, 218, 0.1);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  color: var(--text-light);
  font-size: 14px;
  font-weight: 400;
  margin: 0;
}

.form-input {
  background: var(--bg-secondary);
  border: 1px solid var(--bg-tertiary);
  border-radius: 4px;
  padding: 11px 14px;
  color: var(--text-light);
  font-family: var(--font-main);
  font-size: 15px;
  line-height: 1.5;
  outline: none;
  transition: var(--transition);
  width: 100%;
  height: 44px;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-tint);
}

.form-textarea {
  height: 120px;
  max-height: 220px;
  resize: vertical;
}

/* Submit Button */
.submit-btn {
  border-radius: 999px;
  padding: 1rem 2.5rem;
  font-size: 15px;
  font-family: var(--font-mono);
  font-weight: 500;
  align-self: flex-start;
  margin-top: 8px;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Form Status */
.form-status {
  margin-top: 20px;
  font-family: var(--font-mono);
  font-size: 14px;
  text-align: center;
  min-height: 20px;
  opacity: 0;
  transition: var(--transition);
}

.form-status.success {
  color: var(--accent);
  opacity: 1;
}

.form-status.error {
  color: #ff5555;
  opacity: 1;
}

/* Responsive */
@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .contact-info {
    order: 1;
  }

  .contact-form-wrapper {
    order: 2;
  }

  .contact-header {
    margin-bottom: 40px;
  }
}

@media (max-width: 650px) {
  .contact-form-wrapper {
    padding: 32px 24px;
  }

  .submit-btn {
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .contact-label {
    font-size: 13px;
  }

  .contact-title {
    font-size: clamp(32px, 8vw, 44px);
  }

  .contact-info-heading {
    font-size: 16px;
  }

  .contact-info-text,
  .contact-info-note,
  .contact-list-text,
  .contact-availability li {
    font-size: 14px;
  }

  .form-input {
    padding: 11px 14px;
    font-size: 15px;
    height: 44px;
  }
}

/* Footer */
footer {
  text-align: center;
  padding: 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-dark);
}
footer a {
  color: var(--text-dark);
  padding: 10px;
  display: inline-block;
}
footer a:hover {
  color: var(--accent);
}
.footer-socials {
  display: none;
  margin-bottom: 10px;
}
.footer-socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-dark);
  font-size: 18px;
  transition: var(--transition);
}
.footer-socials a:hover {
  color: var(--bg-primary);
  transform: translateY(-3px);
}

/* Footer social brand-specific hover colors */
.footer-socials a:nth-child(1):hover { /* GitHub */
  background: #24292F;
  border-color: #24292F;
  box-shadow: 0 8px 24px rgba(36, 41, 47, 0.4);
}
.footer-socials a:nth-child(2):hover { /* LinkedIn */
  background: #0A66C2;
  border-color: #0A66C2;
  box-shadow: 0 8px 24px rgba(10, 102, 194, 0.4);
}
.footer-socials a:nth-child(3):hover { /* X */
  background: #000000;
  border-color: #000000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}
.footer-socials a:nth-child(4):hover { /* Instagram */
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  border-color: transparent;
  box-shadow: 0 8px 24px rgba(220, 39, 67, 0.4);
}
.footer-socials a:nth-child(5):hover { /* YouTube */
  background: #FF0000;
  border-color: #FF0000;
  box-shadow: 0 8px 24px rgba(255, 0, 0, 0.4);
}

@media (max-width: 1024px) {
  .footer-socials {
    display: flex;
    justify-content: center;
    gap: 20px;
  }
}

/* ── Bokeh orbs - reduced: fewer, larger, slower, lower opacity ──────────── */
.bokeh-layer {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.bokeh {
  position: absolute;
  border-radius: 50%;
  will-change: transform, opacity;
  animation: bokeh-breathe 12s ease-in-out infinite alternate;
}

/* Subtle ambient glow orbs */
.bokeh-1  { width: 400px; height: 400px; filter: blur(80px); background: radial-gradient(circle, rgba(0,210,180,0.12) 0%, transparent 65%); left: 5%;  top: 55%; animation-duration: 18s; animation-delay: 0s;   }
.bokeh-2  { width: 280px; height: 280px; filter: blur(60px); background: radial-gradient(circle, rgba(0,200,170,0.10) 0%, transparent 65%); left: 8%;  top: 65%; animation-duration: 22s; animation-delay: 4s;   }
.bokeh-3  { width: 200px; height: 200px; filter: blur(50px); background: radial-gradient(circle, rgba(0,230,200,0.08) 0%, transparent 65%); left: 3%;  top: 75%; animation-duration: 16s; animation-delay: 2s;   }

/* Right side glow */
.bokeh-4  { width: 350px; height: 350px; filter: blur(70px); background: radial-gradient(circle, rgba(0,180,160,0.08) 0%, transparent 65%); left: 85%; top: 55%; animation-duration: 20s; animation-delay: 1s;   }
.bokeh-5  { width: 220px; height: 220px; filter: blur(55px); background: radial-gradient(circle, rgba(0,210,180,0.07) 0%, transparent 65%); left: 90%; top: 68%; animation-duration: 18s; animation-delay: 5s;   }

/* Center subtle depth */
.bokeh-6  { width: 300px; height: 300px; filter: blur(60px); background: radial-gradient(circle, rgba(0,150,130,0.05) 0%, transparent 65%); left: 45%; top: 45%; animation-duration: 25s; animation-delay: 3s;   }

/* CSS only animates opacity – JS owns transform (parallax) */
@keyframes bokeh-breathe {
  from { opacity: 0.4; }
  to   { opacity: 0.7; }
}

```

# src/main.jsx

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GithubProvider } from './features/github/GithubProvider'
import { scheduleRefresh } from './animations/gsap'
import './index.css'
import './github.css'
import './features/profile-switcher/ProfileSwitcher.css'
import App from './App.jsx'

// Global ScrollTrigger refresh on load and fonts ready
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => scheduleRefresh(100));
  document.fonts?.ready?.then(() => scheduleRefresh(100));
}

/**
 * Hide the preloader once React has mounted and the first paint is done.
 * This ensures a seamless transition from preloader to app.
 */
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader && !preloader.classList.contains('hidden')) {
    // Use requestAnimationFrame to wait for the next paint
    requestAnimationFrame(() => {
      preloader.classList.add('hidden');
      // Remove from DOM after transition completes
      setTimeout(() => preloader.remove(), 600);
    });
  }
}

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <GithubProvider>
      <App />
    </GithubProvider>
  </StrictMode>,
);

// Hide preloader after React has flushed its initial render
// Using setTimeout(0) to run after the current task (React render) completes
setTimeout(hidePreloader, 0);
```

# src/utils/scroll.js

```js
/**
 * Shared scroll helper for in-page section navigation.
 */

import { prefersReducedMotion } from '../animations/gsap';

export function scrollToSection(href) {
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    target.focus({ preventScroll: true });
  }
}

```

# src/utils/time.js

```js
/**
 * Shared time formatting utilities for browser components.
 * Uses Intl.RelativeTimeFormat for localized, human-readable relative time.
 */

/**
 * Format a date as relative time (e.g., "2 days ago", "in 3 hours").
 * Uses Intl.RelativeTimeFormat for proper localization.
 */
export function timeAgo(dateString) {
  if (!dateString) return '';
  try {
    const diff = (new Date(dateString) - Date.now()) / 1000;
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const units = [
      ['year', 31536000],
      ['month', 2592000],
      ['week', 604800],
      ['day', 86400],
      ['hour', 3600],
      ['minute', 60],
    ];
    for (const [unit, secs] of units) {
      if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
    }
    return 'just now';
  } catch {
    return '';
  }
}

/**
 * Format "Updated {timeAgo(generatedAt)}"
 */
export function formatGeneratedAt(generatedAt) {
  if (!generatedAt) return '';
  return `Updated ${timeAgo(generatedAt)}`;
}
```

# src/utils/url.js

```js
/**
 * Checks if a URL is a valid http(s) URL.
 * URLs containing '...' are placeholders and treated as invalid.
 * @param {string} url - The URL to validate
 * @returns {boolean} True if valid https URL, false otherwise
 */
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('...')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

```

# vite.config.js

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    include: /\.(jsx|js)$/,
  })],
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
  },
  oxc: {
    include: /\.(jsx|js)$/,
  },
})

```

