# Iron Oracle Website

Official website for Iron Oracle - AI-Powered Gym Motivation App

## Setup

Install dependencies:
```bash
npm install
```

## Development

Run development server:
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

Create production build:
```bash
npm run build
```

This generates a static export in the `out` folder.

## Deploy to Vercel

1. Push this folder to a new GitHub repository
2. Go to vercel.com and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure build settings
6. Click "Deploy"

## Custom Domain Setup

After deploying to Vercel:

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your domain: ironoracle.in
4. Follow Vercel's instructions to update DNS records
5. Add the following DNS records in your domain provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

Wait for DNS propagation (can take up to 48 hours).

## Pages

- `/` - Homepage
- `/privacy-policy` - Privacy Policy (required for Google Play)
- `/terms` - Terms of Service
- `/contact` - Contact page

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Static export for optimal performance
