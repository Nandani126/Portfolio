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

### Contact Form Delivery

The contact form now supports **direct email delivery out of the box** via **FormSubmit.co** (`https://formsubmit.co/ajax/nandanikhandelwal26@gmail.com`) with an automatic pre-filled `mailto:` fallback. On the very first message submitted, check `nandanikhandelwal26@gmail.com` once and click **Activate Form** to enable instant delivery.

Optional alternative providers (takes priority when set in `.env` — see `.env.example`):
- **Web3Forms** (`VITE_WEB3FORMS_KEY`)
- **Formspree** (`VITE_FORMSPREE_ENDPOINT`)
