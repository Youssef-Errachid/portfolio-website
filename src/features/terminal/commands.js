/**
 * Terminal Commands Definition
 * Centralized command definitions with responses using portfolio data
 */

import { SITE } from '../../data/site';
import { CONTACT_INFO } from '../../constants/contact';

/**
 * Get social profile URLs from contact info and site data
 */
function getSocialUrls() {
  return {
    devto: CONTACT_INFO.devto || null,
    bluesky: CONTACT_INFO.bluesky || null,
  };
}

/**
 * Get project data from GitHub data (will be passed at runtime)
 */
export function createProjectCommands(githubData) {
  const projects = githubData?.latest?.slice(0, 8) || [];
  
  return {
    projects: {
      description: 'Display my featured projects',
      execute: () => {
        if (!projects.length) {
          return { type: 'error', content: 'No projects data available' };
        }
        
        let output = '<span class="term-accent">📂 Featured Projects</span>\n';
        output += '<span class="term-dim">───────────────────────────────────</span>\n\n';
        
        projects.forEach((project, index) => {
          const stars = project.stars || 0;
          const language = project.language || 'N/A';
          const description = project.description || 'No description available';
          const url = project.url;
          
          output += `  <span class="term-bold">${index + 1}.</span> <span class="term-dir">${project.name}/</span>`;
          output += `  <span class="term-link" data-action="open-url" data-url="${url}">[View on GitHub]</span>\n`;
          output += `     <span class="term-dim">${description}</span>\n`;
          output += `     <span class="term-warning">★ ${stars}</span>  <span class="term-info">${language}</span>\n\n`;
        });
        
        output += '<span class="term-dim">Use: project &lt;name&gt; for details</span>';
        return { type: 'success', content: output };
      }
    },
    
    project: {
      description: 'Show detailed information about a specific project',
      usage: 'project &lt;name&gt;',
      execute: (args) => {
        if (!args.length) {
          return { type: 'error', content: 'Usage: project &lt;name&gt;' };
        }
        
        const projectName = args.join(' ').toLowerCase();
        const project = projects.find(p => p.name.toLowerCase().includes(projectName));
        
        if (!project) {
          return { type: 'error', content: `Project "${args.join(' ')}" not found. Use "projects" to list all.` };
        }
        
        let output = `<span class="term-accent">📦 ${project.name}</span>\n`;
        output += '<span class="term-dim">───────────────────────────────────</span>\n\n';
        output += `<span class="term-bold">Description:</span> ${project.description || 'No description available'}\n\n`;
        output += `<span class="term-bold">Language:</span> ${project.language || 'N/A'}\n`;
        output += `<span class="term-bold">Stars:</span> ${project.stars || 0}\n`;
        output += `<span class="term-bold">Forks:</span> ${project.forks || 0}\n`;
        if (project.homepage) {
          output += `<span class="term-bold">Live Demo:</span> <span class="term-link" data-action="open-url" data-url="${project.homepage}">${project.homepage}</span>\n`;
        }
        output += `<span class="term-bold">Repository:</span> <span class="term-link" data-action="open-url" data-url="${project.url}">${project.url}</span>\n`;
        output += `<span class="term-bold">Last Updated:</span> ${new Date(project.pushedAt).toLocaleDateString()}\n`;
        
        return { type: 'success', content: output };
      }
    },
    
    github: {
      description: 'Open my GitHub profile',
      execute: () => {
        return { 
          type: 'success', 
          content: `Opening GitHub profile...`,
          action: { type: 'open-url', url: SITE.links.github }
        };
      }
    }
  };
}

/**
 * Static commands that don't require external data
 */
export const staticCommands = {
  help: {
    description: 'Display all available commands',
    execute: () => {
      const allCommands = {
        ...staticCommands,
        ...createProjectCommands({}) // placeholder
      };
      
      let output = '<span class="term-accent">Available Commands</span>\n';
      output += '<span class="term-dim">───────────────────────────────────</span>\n\n';
      
      const categories = {
        'General': ['help', 'clear', 'whoami', 'about', 'date', 'neofetch', 'echo'],
        'Skills': ['skills', 'stack'],
        'Projects': ['projects', 'project <name>', 'github'],
        'Profiles': ['social', 'linkedin', 'stackoverflow', 'hackerrank', 'dockerhub', 'devto', 'bluesky'],
        'Contact': ['contact', 'email'],
        'Navigation': ['home', 'open projects', 'open about', 'open contact']
      };
      
      Object.entries(categories).forEach(([category, cmds]) => {
        output += `<span class="term-warning">${category}</span>\n`;
        cmds.forEach(cmd => {
          const desc = staticCommands[cmd]?.description || '';
          output += `  <span class="term-bold">${cmd}</span>  <span class="term-dim">— ${desc}</span>\n`;
        });
        output += '\n';
      });
      
      output += '<span class="term-dim">Use Arrow Up/Down for history. Tab for completion.</span>';
      return { type: 'success', content: output };
    }
  },
  
  clear: {
    description: 'Clear the terminal history',
    execute: () => ({ type: 'clear' })
  },
  
  whoami: {
    description: 'Display my professional introduction',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">Youssef Errachid</span>
<span class="term-dim">───────────────────────────────────</span>
I'm a self-driven <span class="term-bold">Full-Stack Developer</span> specializing
in building (and occasionally designing) exceptional
digital experiences. Currently a Software Developer Intern
at SNRT in Rabat, building an AI-powered (RAG) search
system over documents and audio.

<span class="term-dim">Role:</span>     <span class="term-bold">Software Developer Intern</span>
<span class="term-dim">Focus:</span>   <span class="term-bold">Java · Spring Boot · React · Python · FastAPI</span>
<span class="term-dim">Location:</span> <span class="term-bold">Morocco</span>
<span class="term-dim">Status:</span>  <span class="term-success">● Open to Opportunities</span>`
    })
  },
  
  about: {
    description: 'Show information about me and my journey',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">About Me</span>
<span class="term-dim">───────────────────────────────────</span>
Hello! My name is <span class="term-bold">Youssef</span> and I enjoy creating things that live on
the internet. My interest in software development started back
when I began dissecting complex problems and realized the power of
architecting elegant solutions.

At <span class="term-bold">25</span>, I completed ENAA&apos;s Full-Stack Java &amp; React bootcamp
(2026) and I am now interning at SNRT. My journey is driven by an
unwavering passion for technology and a proactive, self-taught
approach. I dedicate my time to personal projects, mastering robust
backend logic, and crafting intuitive user interfaces.

<span class="term-accent">Principles that drive my work:</span>
  <span class="term-success">▸</span> Algorithmic Prowess
  <span class="term-success">▸</span> Project-Centric Dev
  <span class="term-success">▸</span> Full-Stack Aspiration
  <span class="term-success">▸</span> Perpetual Growth

<span class="term-dim">Use "skills" to see my technical stack.</span>`
    })
  },
  
  date: {
    description: 'Display the current date and time',
    execute: () => ({
      type: 'success',
      content: new Date().toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
      })
    })
  },
  
  neofetch: {
    description: 'Display a developer-style system summary',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">          y@portfolio</span>
<span class="term-dim">───────────────────────────────────</span>
<span class="term-bold">OS:</span>        Portfolio OS v1.0 (React + Vite)
<span class="term-bold">Host:</span>      GitHub Pages / Vercel
<span class="term-bold">Kernel:</span>    JavaScript / TypeScript
<span class="term-bold">Uptime:</span>    Since 2021
<span class="term-bold">Packages:</span>  42 public repos
<span class="term-bold">Shell:</span>     Interactive Terminal
<span class="term-bold">Resolution:</span> ${window.innerWidth}x${window.innerHeight}

<span class="term-accent">Languages:</span>
  <span class="term-warning">JavaScript</span> ████████████████████ 49%
  <span class="term-warning">Java</span>        ████████████ 31%
  <span class="term-warning">CSS</span>         ████ 5%
  <span class="term-warning">C++</span>         ████ 5%
  <span class="term-warning">TypeScript</span>  ██ 3%
  <span class="term-warning">HTML</span>        ██ 3%

<span class="term-accent">Core Stack:</span>
  Java · Spring Boot · React · JavaScript
  MySQL · PostgreSQL · MongoDB
  Docker · Git · REST APIs

<span class="term-dim">Type "skills" for detailed breakdown</span>`
    })
  },
  
  skills: {
    description: 'Display my technical skills grouped into categories',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">⚡ Technical Arsenal</span>
<span class="term-dim">───────────────────────────────────</span>
<span class="term-warning">Languages:</span>  C/C++, C#, Java, JavaScript (ES6+), TypeScript, Python
<span class="term-warning">Frontend:</span>    HTML5/CSS3, React.js, React Router, Redux Toolkit, React Hook Form, Yup/Zod, Tailwind CSS
<span class="term-warning">Backend:</span>     Spring Boot, Spring Security, Spring Data JPA, JPA/Hibernate, Liquibase, MapStruct, FastAPI, Node.js, Express
<span class="term-warning">Databases:</span>   MySQL, PostgreSQL, MongoDB, H2, SQL Server, T-SQL
<span class="term-warning">Tools & DevOps:</span> Git, GitHub, Docker, Docker Compose, Maven, GitHub Actions, Jenkins, Nginx, REST APIs, JWT
<span class="term-warning">Testing:</span>      JUnit, Mockito, Jest, Cypress
<span class="term-warning">Architecture:</span> MVC, Microservices, Clean Architecture
<span class="term-warning">AI & Search:</span>  RAG, Ollama, LLMs/Prompt Engineering, Apache Solr, Vector Search, Whisper, Apache Tika`
    })
  },
  
  stack: {
    description: 'Display my main technology stack',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">🎯 Core Technology Stack</span>
<span class="term-dim">───────────────────────────────────</span>
<span class="term-bold">Backend:</span>    Java, Spring Boot, Spring Security, Spring Data JPA
<span class="term-bold">Frontend:</span>   React, JavaScript, Tailwind CSS
<span class="term-bold">Database:</span>   MySQL, PostgreSQL
<span class="term-bold">DevOps:</span>     Docker, Git, GitHub Actions, Maven
<span class="term-bold">API:</span>        REST, JWT Authentication
<span class="term-bold">Testing:</span>    JUnit, Mockito

<span class="term-dim">Type "skills" for full categorized list</span>`
    })
  },
  
  social: {
    description: 'Display my professional social profiles',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">🌐 Professional Profiles</span>
<span class="term-dim">───────────────────────────────────</span>
<span class="term-bold">GitHub:</span>       <span class="term-link" data-action="open-url" data-url="${CONTACT_INFO.github}">github.com/Youssef-Errachid</span>
<span class="term-bold">LinkedIn:</span>    <span class="term-link" data-action="open-url" data-url="${CONTACT_INFO.linkedin}">linkedin.com/in/youssef-errachid</span>
<span class="term-bold">Stack Overflow:</span><span class="term-link" data-action="open-url" data-url="${SITE.links.stackoverflow}">stackoverflow.com/u/27313124</span>
<span class="term-bold">HackerRank:</span>  <span class="term-link" data-action="open-url" data-url="${SITE.links.hackerrank}">hackerrank.com/yousseferrachid1</span>
<span class="term-bold">Docker Hub:</span>  <span class="term-link" data-action="open-url" data-url="${CONTACT_INFO.dockerhub}">hub.docker.com/u/errachid</span>
<span class="term-bold">X (Twitter):</span> <span class="term-link" data-action="open-url" data-url="${CONTACT_INFO.x}">x.com/Y_Errachid</span>

<span class="term-dim">Use individual commands to open: linkedin, stackoverflow, hackerrank, dockerhub, devto, bluesky</span>`
    })
  },
  
  linkedin: {
    description: 'Open my LinkedIn profile',
    execute: () => ({
      type: 'success',
      content: 'Opening LinkedIn...',
      action: { type: 'open-url', url: CONTACT_INFO.linkedin }
    })
  },
  
  stackoverflow: {
    description: 'Open my Stack Overflow profile',
    execute: () => ({
      type: 'success',
      content: 'Opening Stack Overflow...',
      action: { type: 'open-url', url: SITE.links.stackoverflow }
    })
  },
  
  hackerrank: {
    description: 'Open my HackerRank profile',
    execute: () => ({
      type: 'success',
      content: 'Opening HackerRank...',
      action: { type: 'open-url', url: SITE.links.hackerrank }
    })
  },
  
  dockerhub: {
    description: 'Open my Docker Hub profile',
    execute: () => ({
      type: 'success',
      content: 'Opening Docker Hub...',
      action: { type: 'open-url', url: CONTACT_INFO.dockerhub }
    })
  },
  
  devto: {
    description: 'Open my DEV Community profile',
    execute: () => {
      const urls = getSocialUrls();
      if (urls.devto) {
        return {
          type: 'success',
          content: 'Opening DEV Community...',
          action: { type: 'open-url', url: urls.devto }
        };
      }
      return {
        type: 'info',
        content: 'DEV Community profile not configured yet.'
      };
    }
  },
  
  bluesky: {
    description: 'Open my Bluesky profile',
    execute: () => {
      const urls = getSocialUrls();
      if (urls.bluesky) {
        return {
          type: 'success',
          content: 'Opening Bluesky...',
          action: { type: 'open-url', url: urls.bluesky }
        };
      }
      return {
        type: 'info',
        content: 'Bluesky profile not configured yet.'
      };
    }
  },
  
  contact: {
    description: 'Display my available contact information',
    execute: () => ({
      type: 'success',
      content: `<span class="term-accent">📬 Contact Information</span>
<span class="term-dim">───────────────────────────────────</span>
<span class="term-bold">Email:</span>     <span class="term-link" data-action="open-url" data-url="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</span>
<span class="term-bold">Phone:</span>    ${CONTACT_INFO.phoneDisplay}
<span class="term-bold">WhatsApp:</span>  <span class="term-link" data-action="open-url" data-url="${CONTACT_INFO.whatsapp}">Open Chat</span>
<span class="term-bold">Resume:</span>    <span class="term-link" data-action="open-url" data-url="/files/Youssef-Errachid-CV.pdf">Download PDF</span>

<span class="term-dim">Type "email" to open default email client</span>`
    })
  },
  
  email: {
    description: 'Open default email application',
    execute: () => ({
      type: 'success',
      content: 'Opening email client...',
      action: { type: 'open-url', url: `mailto:${CONTACT_INFO.email}` }
    })
  },
  
  home: {
    description: 'Navigate to the homepage',
    execute: () => ({
      type: 'success',
      content: 'Navigating to home...',
      action: { type: 'navigate', target: 'hero' }
    })
  },
  
  'open projects': {
    description: 'Navigate to the projects section',
    execute: () => ({
      type: 'success',
      content: 'Navigating to projects...',
      action: { type: 'navigate', target: 'projects' }
    })
  },
  
  'open about': {
    description: 'Navigate to the about section',
    execute: () => ({
      type: 'success',
      content: 'Navigating to about...',
      action: { type: 'navigate', target: 'about' }
    })
  },
  
  'open contact': {
    description: 'Navigate to the contact section',
    execute: () => ({
      type: 'success',
      content: 'Navigating to contact...',
      action: { type: 'navigate', target: 'contact' }
    })
  },
  
  echo: {
    description: 'Print a message',
    usage: 'echo <message>',
    execute: (args) => ({
      type: 'success',
      content: args.join(' ')
    })
  }
};