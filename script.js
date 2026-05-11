document.documentElement.classList.add('js-enabled');

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

if (navToggle && siteNav) {
  navToggle.setAttribute('aria-expanded', 'false');

  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const fallbackProjects = [
  {
    id: 1,
    title: 'Customized Foundation & Lipstick Machine',
    type: 'Smart Beauty Device | Product Innovation',
    description:
      'A smart beauty device that scans customer skin tone and produces personalized foundation and lipstick products.',
    callout:
      'Designed to support a more personalized beauty experience through skin tone scanning, tailored formulation, and automated product output.',
    featured: true,
    badge: 'Featured Project',
    linkUrl: '',
    linkLabel: 'Request project link',
    image: '',
    tags: ['Product Innovation', 'Automation', 'Customer Experience'],
    highlights: ['Skin tone scanning', 'Personalized cosmetic output', 'Customer-focused beauty technology']
  }
];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function loadProjects() {
  try {
    const response = await fetch('./assets/projects.json');
    if (!response.ok) {
      throw new Error(`Failed to load projects.json: ${response.status}`);
    }

    const data = await response.json();
    displayProjects(Array.isArray(data.projects) ? data.projects : fallbackProjects);
  } catch (error) {
    console.error('Error loading projects:', error);
    displayProjects(fallbackProjects);
  }
}

function createProjectMedia(project) {
  if (project.image) {
    return `
      <div class="project-media">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">
      </div>
    `;
  }

  if (project.featured) {
    const metaTags = Array.isArray(project.tags) ? project.tags.slice(0, 3).map(tag => `<span>${escapeHtml(tag)}</span>`).join('') : '';

    return `
      <div class="project-media project-media-featured">
        <div class="project-media-copy">
          <span class="project-media-label">${escapeHtml(project.badge || 'Featured Project')}</span>
          <h4>${escapeHtml(project.title)}</h4>
          <p>${escapeHtml(project.callout || project.description)}</p>
        </div>
        <div class="project-media-meta">${metaTags}</div>
      </div>
    `;
  }

  const initials = project.title
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();

  return `
    <div class="project-media">
      <span class="project-initials">${escapeHtml(initials)}</span>
    </div>
  `;
}

let revealObserver = null;

function displayProjects(projects) {
  const container = document.getElementById('projectsContainer');
  if (!container) return;

  container.innerHTML = '';

  projects.forEach((project, index) => {
    const projectCard = document.createElement('article');
    const isFeatured = Boolean(project.featured || index === 0);
    projectCard.className = `project-card reveal${isFeatured ? ' featured' : ''}`;

    const tags = Array.isArray(project.tags)
      ? project.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')
      : '';

    const highlights = Array.isArray(project.highlights) && project.highlights.length
      ? `<ul class="project-highlights">${project.highlights.map(point => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`
      : '';

    const badge = project.badge
      ? `<span class="section-kicker">${escapeHtml(project.badge)}</span>`
      : '';

    const linkHref = project.linkUrl || project.github || '';
    const linkLabel = project.linkLabel || (linkHref ? 'Open project' : 'Request project link');
    const footerLink = linkHref
      ? `<a class="project-link" href="${escapeHtml(linkHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkLabel)}</a>`
      : `<a class="project-link secondary" href="#contact">${escapeHtml(linkLabel)}</a>`;

    projectCard.innerHTML = `
      ${createProjectMedia(project)}
      <div class="project-content">
        <div class="project-body">
          ${badge}
          <p class="project-type">${escapeHtml(project.type)}</p>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          ${project.callout ? `<p class="project-callout">${escapeHtml(project.callout)}</p>` : ''}
          ${highlights}
          <div class="project-tags">${tags}</div>
        </div>
        <div class="project-footer">
          ${footerLink}
        </div>
      </div>
    `;

    container.appendChild(projectCard);
    if (revealObserver) {
      revealObserver.observe(projectCard);
    } else {
      projectCard.classList.add('is-visible');
    }
  });
}

function initRevealAnimations() {
  const autoReveal = document.querySelectorAll('.section, .hero-text, .hero-visual');
  autoReveal.forEach(element => element.classList.add('reveal'));

  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(element => revealObserver.observe(element));
}

document.addEventListener('DOMContentLoaded', () => {
  loadProjects();
  initRevealAnimations();
});
