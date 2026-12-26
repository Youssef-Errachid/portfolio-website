/**
 * Single source of truth for site-wide metadata, links, and navigation.
 * All components should import from here instead of hardcoding values.
 */

import { CONTACT_INFO } from '../constants/contact.js';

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
    bluesky: 'https://bsky.app/profile/errachid01.bsky.social',
  },
};