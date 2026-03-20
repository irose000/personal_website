# Personal Portfolio Website

A clean, modern single-page portfolio website built with React + Vite.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Customization

### Update Your Information

Edit `src/App.jsx` and update the `personalInfo` object:

```javascript
const personalInfo = {
  fullName: "Your Full Name",       // Your name
  title: "Software Engineer",       // Your job title
  email: "your.email@example.com",  // Your email
  phone: "+1 (555) 123-4567",       // Your phone number
  linkedin: "https://www.linkedin.com/in/irose/",
  github: "https://github.com/irose000",
  resumeFile: "/resume.pdf"
};
```

### Add Your Resume

1. Export your resume as a PDF
2. Name it `resume.pdf`
3. Place it in the `public/` folder

### Update Page Title and Favicon

- Edit `index.html` to change the page title
- Replace `public/favicon.svg` with your own (update the letter in the SVG)

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Vite and deploy!

The site will be live at `your-project.vercel.app` (you can add a custom domain later).

## Tech Stack

- React 19
- Vite
- React Icons
- CSS (no framework - clean custom styles)
