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
