# Aimee — Author Website

A whimsical, enchanting author website for *A Life Well Raised*.

## Deploy to Vercel (step by step)

### 1. Set up the project locally
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+), then:

```bash
cd author-site
npm install
```

### 2. Test locally (optional)
```bash
npm run dev
```
This opens the site at `http://localhost:5173` so you can preview it.

### 3. Push to GitHub
- Go to [github.com](https://github.com) and create a new repository (e.g. `author-site`)
- Then run:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/author-site.git
git push -u origin main
```

### 4. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **"Add New Project"**
3. Import your `author-site` repository
4. Vercel auto-detects Vite — just click **"Deploy"**
5. Done! Your site will be live at `your-project.vercel.app`

### 5. Custom domain (later)
In your Vercel project settings under **Domains**, you can add a custom domain anytime.

## Tech Stack
- React 18
- Vite
- Vanilla CSS (no dependencies)
