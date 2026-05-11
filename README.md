# Randima Dulmini Portfolio

A responsive personal portfolio website for **Randima Dulmini**, a Marketing Management student at Rajarata University of Sri Lanka.

The site highlights:
1. Professional profile and personal information
2. Academic qualifications
3. Core strengths and interests
4. Featured portfolio project
5. Contact and social links

## Live Preview

Open `index.html` in a browser to view the website locally.

## Features

1. Clean, responsive one-page portfolio layout
2. Sticky header with smooth navigation links
3. Hero section with profile photo and downloadable CV button
4. About section with bio, details, and qualifications
5. Skills and interests sections with card-based design
6. Photo gallery for personal photography
7. Dynamic project rendering from `assets/projects.json`
8. Reveal-on-scroll animations using IntersectionObserver

## Tech Stack

1. HTML5
2. CSS3 (custom properties, responsive layout, animations)
3. Vanilla JavaScript (DOM interactions + dynamic project loading)
4. JSON (project content source)

## Folder Structure

```text
Portfolio/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
`-- assets/
    |-- profilePhoto.png
    |-- photo1.jpg
    |-- photo2.jpg
    |-- photo3.jpg
    |-- photo4.jpg
    |-- projects.json
    `-- photos/
```

## Run Locally

No build tools or dependencies are required.

1. Clone or download the project.
2. Open the project folder.
3. Start `index.html` in your browser.

Recommended option:
1. Use VS Code with Live Server extension for automatic refresh.

## Project Data (`assets/projects.json`)

Project cards in the portfolio section are loaded from `assets/projects.json`.

Example object:

```json
{
  "id": 1,
  "title": "Customized Foundation & Lipstick Machine",
  "type": "Smart Beauty Device | Product Innovation",
  "description": "A smart beauty device that scans customer skin tone and produces personalized foundation and lipstick products.",
  "callout": "Designed to support a more personalized beauty experience through skin tone scanning, tailored formulation, and automated product output.",
  "featured": true,
  "badge": "Featured Project",
  "linkUrl": "",
  "linkLabel": "Request project link",
  "image": "",
  "tags": ["Product Innovation", "Automation", "Customer Experience"],
  "highlights": [
    "Skin tone scanning",
    "Personalized cosmetic output",
    "Customer-focused beauty technology"
  ]
}
```

### Add a New Project

1. Open `assets/projects.json`.
2. Add a new object to the `projects` array.
3. If using an image, set `image` to a valid path such as `./assets/your-image.jpg`.
4. Save and refresh the page.

## Customization Guide

### 1. Personal Information

Edit content directly in `index.html`:
1. Name and headline
2. About text
3. Contact details
4. Social media links

### 2. Colors and Theme

Edit CSS variables in `style.css` under `:root`:

```css
:root {
  --bg: #f4f7f4;
  --surface: rgba(255, 255, 255, 0.84);
  --ink: #13212d;
  --muted: #536271;
  --accent: #0f766e;
  --accent-2: #d6a85e;
}
```

### 3. Gallery Images

Current gallery images are loaded from:
1. `./assets/photo1.jpg`
2. `./assets/photo2.jpg`
3. `./assets/photo3.jpg`
4. `./assets/photo4.jpg`

To replace them, keep the same names or update the paths in `index.html`.

## Accessibility and UX Notes

1. Uses semantic sections and headings
2. Includes descriptive `alt` text for profile and gallery images
3. Provides keyboard focus styles for links and buttons
4. Respects reduced-motion preference via `prefers-reduced-motion`

## Browser Support

1. Chrome/Edge (latest)
2. Firefox (latest)
3. Safari (latest)
4. Mobile browsers on Android and iOS

## Contact

1. Email: `randimadulmini224@gmail.com`
2. LinkedIn: <https://www.linkedin.com/in/randima-dulmini-6a1119379>
3. Facebook: <https://www.facebook.com/share/1CKSJUUqgV/?mibextid=wwXIfr>

## License

This project is for personal portfolio use.

---

Last updated: May 2026