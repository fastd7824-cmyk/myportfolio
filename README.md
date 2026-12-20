# Portfolio Website

Personal portfolio built with **Vite**, **React**, **Tailwind CSS**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize your content

| What | Where |
| --- | --- |
| Name, bio, email | `src/components/Hero.jsx`, `About.jsx`, `Contact.jsx`, `Footer.jsx` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Experience | `src/data/experience.js` |
| Education | `src/data/education.js` |
| Theme logic | `src/hooks/useTheme.js` |

## Assets

Place your files here:

```
public/
  resume.pdf
  favicon.svg
  images/
    profile.svg          # swap for profile.jpg when ready
    project1.svg
    project2.svg
    project3.svg
    project4.svg
```

Replace the SVG placeholders with your own photos (`.jpg` / `.png` / `.webp`) and update the paths in `src/data/projects.js` and `About.jsx`.

## Structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, …
  data/         projects, skills, experience, education
  hooks/        useTheme
  App.jsx
  main.jsx
  index.css
```

## Notes

- Dark / light mode is persisted in `localStorage`.
- The contact form currently shows a success message locally — connect it to Formspree, EmailJS, or your own API when ready.
