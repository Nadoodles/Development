# Portfolio Deployment Guide

## Development

```bash
npm run dev
```

Starts the development server at http://localhost:5173/

## Building for Production

```bash
npm run build
```

Creates optimized production build in `dist/` folder

## Preview Production Build

```bash
npm run preview
```

Preview the production build locally

## Deployment Options

### 1. Netlify (Recommended)

1. Connect your Git repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push

### 2. Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in project directory
3. Follow prompts for deployment

### 3. GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

### 4. Static Hosting (AWS S3, etc.)

1. Run: `npm run build`
2. Upload contents of `dist/` folder to your hosting service

## Environment Variables

Create `.env` file for environment-specific configs:

```
VITE_API_URL=your_api_url
VITE_CONTACT_EMAIL=your_email
```

## Performance Tips

- Images should be optimized and placed in `public/` folder
- Consider using lazy loading for project images
- Use React.memo() for components that don't change often
- Implement code splitting for larger applications
