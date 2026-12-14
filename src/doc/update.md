# Project Handoff: Winston.dev Portfolio

## 1. Project Overview

We are building a personal developer portfolio from scratch.

- **Brand:** Winston.dev
- **Professional positioning:** AI-Native Full-Stack Developer
- **Purpose:** Employment and freelance opportunities
- **Design direction:** Editorial Creative (Concept 2)
- **Architecture:** B (Feature/Section-Based), designed to evolve toward C when necessary.
- **Approach:** I write the implementation code myself. ChatGPT acts as my senior developer mentor.

## 2. Design Decisions

**Color palette:**
- Ivory: `#F7F3EC`
- Ink: `#171717`
- Vermilion: `#E94B2C`
- Stone: `#D9D4CB`
- White: `#FFFFFF`

**Typography:**
- Playfair Display: Headings
- Inter: Body text and interface elements

**Visual direction:**
- Large editorial typography
- Spacious layouts
- Minimalist navigation
- Vermilion accents
- Thin borders and subtle details
- Centered personal photo in the hero section
- Fully responsive desktop and mobile layouts

## 3. Technology Stack

- React
- JavaScript
- Vite
- Tailwind CSS v4
- Git and GitHub
- React Router (when needed)

Backend and database will be introduced only when justified by actual requirements.

## 4. Project Architecture

Our planned structure:

```text
my-portfolio/
├── public/
│   └── images/
│       ├── profile/
│       └── projects/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   └── layout/
│   ├── sections/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── skills/
│   │   ├── projects/
│   │   ├── experience/
│   │   └── contact/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

This is the target architecture, not necessarily a confirmation that every directory has already been created.

## 5. Work Completed

### Milestone 01: Project Foundation
- Created the React + Vite project.
- Project directory: `C:\Users\Winston\Documents\programming\my-portfolio`
- Node.js and npm are installed.
- Git is installed.

### Milestone 02: Tailwind CSS Setup
Installed:

```powershell
npm install tailwindcss @tailwindcss/vite
```

Configured `vite.config.js`:

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Configured `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-ivory: #F7F3EC;
  --color-ink: #171717;
  --color-vermilion: #E94B2C;
  --color-stone: #D9D4CB;
  --color-white: #FFFFFF;
}
```

### Build Verification

Executed:

```powershell
npm run build
```

Result: Successful.

We learned:
- `npm run dev`: Runs the development server.
- `npm run build`: Compiles and optimizes the project for deployment.
- `npm run preview`: Previews the production build locally.

The early build was a baseline configuration check, not a deployment step.

## 6. Current Progress

**Milestone 03: Design System**

Completed:
- Selected color palette.
- Added custom Tailwind color tokens.

Not yet completed:
- Loading Google Fonts.
- Registering font tokens in Tailwind.
- Establishing global typography defaults.
- Defining reusable spacing and layout conventions.
- Creating a visual test component.

## 7. Immediate Next Step

Continue with **Milestone 03.2: Typography**.

### Task A: Load Google Fonts

Open the root `index.html`.

Inside `<head>`, add:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">
```

### Task B: Register Font Tokens

Add these declarations inside the existing `@theme` block in `src/index.css`:

```css
--font-heading: "Playfair Display", serif;
--font-body: "Inter", sans-serif;
```

### Task C: Verify Font Usage

Understand these Tailwind classes:

```jsx
<h1 className="font-heading text-5xl">
  Building things that matter.
</h1>

<p className="font-body text-base">
  I build practical digital experiences.
</p>
```

After implementation, review the files before proceeding to global typography defaults.

## 8. Remaining Development Roadmap

1. Finish typography and design tokens.
2. Establish global styles.
3. Build navigation.
4. Build the centered hero section.
5. Build About.
6. Build Skills.
7. Build Projects and reusable project cards.
8. Build Experience.
9. Build Contact and Footer.
10. Add responsive refinements and interactions.
11. Add accessibility and SEO.
12. Test and deploy.

## 9. Instructions for the Next AI

Act as a senior software engineer and practical