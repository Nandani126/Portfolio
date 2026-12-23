# Nandani Khandelwal — Data Analyst & Business Intelligence Portfolio

A public, single-page personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Your Content & Assets

All portfolio text, links, projects, skills, experience, education, certifications, and achievements live in one file:

- `src/data/portfolioData.js`

### Optional Assets You Can Add Anytime

1. **Profile Photo**: Place your photo at `public/images/profile.jpg` and set `profile.photoUrl = '/images/profile.jpg'` in `src/data/portfolioData.js`.
2. **Resume PDF**: Replace `public/resume/Nandani_Khandelwal_Resume.pdf` with your latest resume PDF (a clean, ATS-friendly PDF built from your verified details is already included so the Download Resume button works out of the box).
3. **Certificate File**: Place your Infosys Springboard certificate in `public/certificates/` (PDF or PNG/JPG) and set `certifications[0].fileUrl` (and `fileType: 'pdf'` or `'image'`) in `src/data/portfolioData.js`.
4. **Project Screenshots & Verified Repo Links**: Once ready, update `screenshotUrl`, `githubUrl`, `isRepoVerified`, and `liveUrl` in `src/data/portfolioData.js`.

### Contact Form Delivery (Optional)

The contact form works out of the box by validating inputs and opening a pre-filled `mailto:` draft to `nandanikhandelwal26@gmail.com`.

To enable direct API delivery without a custom backend:
1. Copy `.env.example` to `.env`.
2. Add either a free **Web3Forms** key (`VITE_WEB3FORMS_KEY`) or a **Formspree** endpoint (`VITE_FORMSPREE_ENDPOINT`).
3. Restart `npm run dev` or rebuild for production.
