/**
 * Single source of truth for site-wide metadata, links, and navigation.
 * All components should import from here instead of hardcoding values.
 */

export const SITE = {
  name: 'Youssef Errachid',
  role: 'Full-Stack Developer · Java, Spring Boot & React',
  location: 'Morocco',
  email: 'youssefErrachid91@gmail.com',
  resumeUrl: '/files/Youssef-Errachid-CV.pdf',
  links: {
    github: 'https://github.com/Youssef-Errachid',
    hackerrank: 'https://www.hackerrank.com/profile/yousseferrachid1',
    stackoverflow: 'https://stackoverflow.com/users/27313124',
    linkedin: 'https://linkedin.com/in/youssef-errachid',
  },
  // Navigation items matching the navbar (label + section id)
  navItems: [
    { label: 'About', href: '#about' },
    { label: 'My Journey', href: '#experience' },
    { label: 'Technical Arsenal', href: '#skills' },
    { label: 'Work', href: '#projects' },
    { label: 'Profiles', href: '#profiles' },
    { label: 'Contact', href: '#contact' },
  ],
};