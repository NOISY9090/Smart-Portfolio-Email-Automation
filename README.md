# Navaneeth Mohan — Portfolio & Email Automation

A personal portfolio website built to present my work in **cybersecurity, artificial intelligence, web development, and software projects**. It also includes a contact workflow that allows visitors, recruiters, and collaborators to send enquiries and receive a confirmation email when automatic replies are configured.

**Live website:** https://scintillating-cocada-ebb063.netlify.app/

## Features

- Responsive personal portfolio with Home, About, Skills, Projects, Experience, and Contact sections.
- Project showcase with category filters and project detail views.
- Interactive portfolio terminal and command palette.
- Cybersecurity dashboard demonstration with simulated telemetry and threat analytics.
- Contact form with input validation and configurable email delivery.
- Server-side contact endpoint using Resend.
- Optional automatic confirmation email to the visitor.
- Anti-spam measures, request throttling, and server-side input sanitization.
- Resume and certificate viewing/download sections.
- Social and direct-contact links configurable through environment variables.

## Tech Stack

- **Frontend:** React 19, Vite 8
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Backend email endpoint:** Node.js serverless API route
- **Email provider:** Resend
- **Deployment configuration:** Vercel (`vercel.json`)

## Run Locally

### 1. Requirements

- Node.js (use a current LTS release)
- npm

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Set the required values in `.env.local`:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | **Private** Resend API key used only by the server |
| `CONTACT_TO_EMAIL` | Inbox that receives contact form submissions |
| `CONTACT_FROM_EMAIL` | Verified sender address, e.g. `Portfolio <contact@yourdomain.com>` |
| `CONTACT_AUTO_REPLY` | Set to `true` to send a confirmation email to the visitor |
| `VITE_CONTACT_EMAIL` | Public email address shown on the website |
| `VITE_RESUME_URL` | Public resume path, usually `/resume.pdf` |
| `VITE_GITHUB_URL` | GitHub profile URL |
| `VITE_LINKEDIN_URL` | LinkedIn profile URL |
| `VITE_INSTAGRAM_URL` | Instagram profile URL |
| `VITE_CONTACT_API_ENDPOINT` | Optional contact API endpoint; defaults to `/api/contact` |

Optional EmailJS or Formspree variables are also listed in `.env.example` for alternative delivery setups.

**Security:** Never add a real API key to a `VITE_*` variable. Never commit `.env`, `.env.local`, or any file containing credentials. The Resend key and other private delivery settings must remain server-side.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite.

### 5. Check the production build

```bash
npm run lint
npm run build
npm run preview
```

## Email Delivery & Deployment

The repository contains `api/contact.js`, a server-side endpoint designed for Vercel deployment. The Vite development configuration also provides a local `/api/contact` handler for development.

For production email delivery:

1. Create a Resend account and an API key.
2. Verify the sending domain/address required by Resend.
3. Deploy this repository to Vercel.
4. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in **Vercel → Project Settings → Environment Variables**.
5. Optionally set `CONTACT_AUTO_REPLY=true`.
6. Redeploy after changing environment variables.

The included `vercel.json` configures the Vite build output and SPA fallback. The `/api/contact` route is written for Vercel's serverless runtime. If deploying to Netlify, adapt this route to a Netlify Function or configure a compatible backend endpoint; simply uploading `api/contact.js` does not automatically make it a Netlify Function.

A success message in the browser should only be shown when the configured provider/API confirms acceptance. Check provider logs and inbox delivery when testing end-to-end.

## Deploying the Frontend

### Vercel

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Add the server-side and public environment variables in project settings.

### Netlify

The static frontend can be built with `npm run build` and published from `dist`. For the contact form to send email, configure a Netlify Function or an external API endpoint and set `VITE_CONTACT_API_ENDPOINT` to that endpoint. Do not expose private provider keys in frontend variables.

## Project Structure

```text
.
├── api/
│   └── contact.js
├── public/
│   ├── certificates/
│   ├── favicon.svg
│   ├── icons.svg
│   └── resume.pdf
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
└── vercel.json
```

## Responsible Use

The cybersecurity dashboard in this portfolio is a **demonstration using simulated telemetry**, not a live security operations platform. Any security testing tools or demonstrations should only be used on systems you own or have explicit permission to test.

## Author

**Navaneeth Mohan**  
B.E. Cybersecurity Student  
KPR Institute of Engineering and Technology, Coimbatore

- Portfolio: https://scintillating-cocada-ebb063.netlify.app/
- GitHub: https://github.com/NOISY9090

---

Built as a personal learning and portfolio project.
