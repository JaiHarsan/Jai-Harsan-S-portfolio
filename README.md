# Jai Harsan S — Portfolio

Personal software engineering portfolio built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Optional Configuration

Create a `.env` file in the project root to configure your contact email and Formspree endpoint:

```env
VITE_CONTACT_EMAIL=your-email@example.com
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

To enable resume downloads, place your PDF at `public/Jai-Harsan-Resume.pdf`.

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
4. Add `VITE_CONTACT_EMAIL` and `VITE_FORMSPREE_ENDPOINT` under **Environment Variables** if configured.
