/**
 * Bundled fallback content + first-run seed source.
 *
 * The Spring Boot backend is the runtime source of truth once reachable.
 * These defaults keep the public portfolio fully functional when the API is
 * unavailable (e.g. static preview) and document the editable content shape.
 */

import { SITE } from './site.js';
import { PROJECTS, FILTERS } from './projects.js';
import { CONTACT_INFO } from '../constants/contact.js';
import { NAV_LINKS } from '../constants/navigation.js';
import networkData from './network.manual.json';
import coursesData from './courses.manual.json';
import { PHRASES } from '../hooks/useTypewriter.js';

export const DEFAULT_CONTENT = {
  site: {
    name: SITE.name,
    role: SITE.role,
    location: SITE.location,
    email: SITE.email,
    phone: CONTACT_INFO.phone,
    phoneDisplay: CONTACT_INFO.phoneDisplay,
    whatsapp: CONTACT_INFO.whatsapp,
    resumeUrl: SITE.resumeUrl,
    status: 'Open to work',
    headerSubtitle: 'Full-Stack Developer',
    headerResumeLabel: 'Resume',
    links: {
      github: SITE.links.github,
      hackerrank: SITE.links.hackerrank,
      stackoverflow: SITE.links.stackoverflow,
      dockerhub: SITE.links.dockerhub,
      linkedin: SITE.links.linkedin,
      bluesky: SITE.links.bluesky,
      x: CONTACT_INFO.x,
      instagram: CONTACT_INFO.instagram,
      youtube: CONTACT_INFO.youtube,
      facebook: CONTACT_INFO.facebook,
      discord: CONTACT_INFO.discord,
      whatsapp: CONTACT_INFO.whatsapp,
    },
  },
  navigation: NAV_LINKS.map((link) => ({ ...link })),
  hero: {
    eyebrow: 'Hi, my name is',
    title: 'Youssef Errachid.',
    subtitlePhrases: [...PHRASES],
    descriptionFull:
      "I'm a self-driven Full-Stack Developer specializing in building (and occasionally designing) exceptional digital experiences. Currently a Software Developer Intern at SNRT in Rabat, building an AI-powered (RAG) search system over documents and audio.",
    descriptionShort:
      'Full-Stack Developer, currently an intern at SNRT in Rabat building an AI-powered (RAG) search system over documents and audio.',
    techChips: ['Java', 'Spring Boot', 'React', 'Node.js', 'Python'],
    cta: {
      workDesktop: 'Check out my work!',
      workMobile: 'View work',
      contact: 'Get in Touch',
      cv: 'Download CV',
    },
    image: {
      src: '/images/profile.png',
      alt: 'Youssef Errachid',
    },
  },
  about: {
    heading: 'About Me',
    paragraphs: [
      'Hello! My name is Youssef and I enjoy creating things that live on the internet. My interest in software development started back when I began dissecting complex problems and realized the power of architecting elegant solutions.',
      "At 25, I completed ENAA's Full-Stack Java & React bootcamp (2026) and I am now interning at SNRT. My journey is driven by an unwavering passion for technology and a proactive, self-taught approach. I dedicate my time to personal projects, mastering robust backend logic, and crafting intuitive user interfaces.",
      'Here are a few principles that drive my work:',
    ],
    principles: [
      'Algorithmic Prowess',
      'Project-Centric Dev',
      'Full-Stack Aspiration',
      'Perpetual Growth',
    ],
    stats: [
      { value: '2+', label: 'Years of Coding Experience' },
      { value: '10+', label: 'Completed Projects' },
    ],
  },
  experience: {
    heading: 'My Journey',
    items: [
      {
        id: 'snrt',
        icon: 'fas fa-briefcase',
        date: 'Oct 2026 — Jan 2027',
        title: 'Software Developer Intern',
        org: 'SNRT, Rabat',
        desc: 'Building an intelligent RAG search system over documents (PDF, DOCX, CSV, XML) and audio with my teammate Ayoub Sofi. The pipeline uses Apache Tika with OCR and ffmpeg + faster-whisper for extraction, MongoDB for storage, Apache Solr for BM25 and vector indexing, and a FastAPI + React frontend with a local LLM via Ollama, all containerized with Docker.',
        tags: ['RAG', 'FastAPI', 'React', 'Apache Solr', 'MongoDB', 'Ollama', 'Docker'],
        current: true,
      },
      {
        id: 'enaa',
        icon: 'fas fa-university',
        date: 'Jan 2026 — Sep 2026',
        title: 'Full-Stack Java & React Bootcamp',
        org: 'École Numérique Ahmed Al Hansali (ENAA), Beni Mellal',
        desc: 'Completed an intensive 9-month program covering Java/OOP, Java EE (Servlets, JPA, Thymeleaf), Spring Boot REST APIs, Spring Security + JWT, Docker and CI/CD (Jenkins, GitHub Actions), React (hooks, Router, Redux Toolkit, testing), and microservices with Spring Cloud. Included a first look at LLMs, RAG, and AI agents.',
        tags: ['Java', 'Spring Boot', 'React', 'Spring Cloud', 'Docker', 'CI/CD', 'LLMs/RAG'],
        current: false,
      },
      {
        id: 'growth',
        icon: 'fas fa-laptop-code',
        date: '2023 — Present',
        title: 'Full-Stack Developer in Growth',
        org: 'Self-taught builder of modern web and backend solutions',
        desc: "I'm focused on building secure, modern applications with Java, Spring Boot, React, and REST APIs. My work centers on turning real-world ideas into practical projects with strong architecture, clean code, and a problem-solving mindset.",
        tags: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Clean Architecture'],
        current: false,
      },
      {
        id: 'bac',
        icon: 'fas fa-graduation-cap',
        date: '2020 — 2021',
        title: 'Baccalauréat Sciences de la Vie et de la Terre',
        org: 'Lycée Moulay Rachid, Aguelmous',
        desc: 'Completed a scientific baccalaureate that sharpened my analytical thinking, discipline, and ability to approach challenges with a methodical mindset.',
        tags: ['Science', 'Mathematics', 'Analytical Thinking'],
        current: false,
      },
    ],
  },
  skills: {
    heading: 'Technical Arsenal',
    subtitle: 'The tools and technologies I use to design, build and ship full-stack applications.',
    cards: [
      {
        id: 'frontend',
        title: 'Frontend',
        description: 'Responsive, accessible interfaces built with React and modern CSS.',
        chips: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'React.js',
          'Tailwind CSS',
          'Bootstrap',
          'Material UI',
          'Lucide React',
          'React Icons',
          'Axios',
        ],
      },
      {
        id: 'backend',
        title: 'Backend',
        description: 'Secure, scalable REST APIs with Java and the Spring ecosystem.',
        chips: [
          'Java',
          'C++',
          'Spring Framework',
          'Spring Boot',
          'Spring Security',
          'Spring Data JPA',
          'REST APIs',
          'JWT',
          'JUnit',
        ],
      },
      {
        id: 'databases',
        title: 'Databases',
        description: 'Relational data modelling and efficient queries with MySQL.',
        chips: ['MySQL', 'SQL'],
      },
      {
        id: 'workflow',
        title: 'Tools & Workflow',
        description: 'Version control, containers, testing and deployment from code to production.',
        chips: [
          'Git',
          'GitHub',
          'Docker',
          'Swagger',
          'Maven',
          'IntelliJ IDEA',
          'VS Code',
          'Postman',
          'Agile / Scrum',
          'Vercel',
          'Netlify',
          'Render',
        ],
      },
    ],
  },
  projects: {
    heading: "Some Things I've Built",
  },
  projectFilters: FILTERS.map((f) => ({ ...f })),
  profiles: {
    heading: 'Profiles',
  },
  network: {
    heading: 'Developer Network',
    ...networkData,
  },
  courses: {
    ...coursesData,
  },
  contact: {
    label: "07. What's Next?",
    title: 'Need more information?',
    infoHeading: 'Send me a message',
    infoText: 'For any question, project or collaboration, feel free to reach out using the form, or contact me directly.',
    infoNote: 'For quick replies, WhatsApp is the fastest way to reach me.',
    items: [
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
    ],
    availabilityHeading: 'Availability',
    availability: [
      'Monday – Friday: 9h – 18h',
      'Saturday: 10h – 14h',
      'Response time: within 24h',
    ],
  },
  footer: {
    headings: {
      navigate: 'Navigate',
      connect: 'Connect',
      resources: 'Resources',
    },
    taglineLines: [
      'Full-Stack Developer — Java · Spring Boot · React · AI (RAG).',
      `Based in ${SITE.location}.`,
    ],
    status: 'Open to work',
    ctaTitle: "Let's work together",
    ctaText: "Have a project, a role, or an idea? Let's build something reliable.",
    ctaLabel: 'Get in touch',
    builtWithLabel: 'Built with',
    copyrightSuffix: 'All rights reserved.',
    wordmark: 'ERRACHID',
    connectLabels: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      bluesky: 'Bluesky',
      hackerrank: 'HackerRank',
      stackoverflow: 'Stack Overflow',
      email: 'Email',
      resume: 'Resume',
    },
    bottomLabels: {
      resume: 'Resume',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    backToTopLabel: 'Back to top',
  },
};

export const DEFAULT_PROJECTS = PROJECTS.map((project, index) => ({
  ...project,
  demo: project.demo ?? '',
  featured: project.featured ?? false,
  published: project.published ?? true,
  order: project.order ?? index,
}));

export const DEFAULT_PROJECT_FILTERS = FILTERS;
