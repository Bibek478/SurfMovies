# GitHub Pages Deployment Guide

## Pre-Deployment Checklist ✅

All the necessary changes have been made to ensure proper deployment to GitHub Pages:

### 1. **Configuration Files**
- ✅ `vite.config.js` - Base path set to `/Movies/`
- ✅ `package.json` - Homepage set to `https://Bibek478.github.io/Movies`
- ✅ `App.jsx` - Router basename configured as `/Movies`

### 2. **Asset Paths Fixed**
All asset paths have been updated to work with the `/Movies/` base path:
- ✅ `/Movies/search.svg` in Search component
- ✅ `/Movies/star.svg` in MovieCard component
- ✅ `/Movies/No-Poster.png` for fallback movie poster
- ✅ `/Movies/BG.png` for background pattern in CSS

### 3. **SPA Routing for GitHub Pages**
- ✅ `public/.nojekyll` - Created to prevent Jekyll processing
- ✅ `public/404.html` - Redirects for client-side routing
- ✅ `index.html` - Script to handle URL redirects

### 4. **Code Quality**
- ✅ Removed unused React imports from Spinner and Search components
- ✅ Fixed localStorage persistence issue in WatchlistContext
- ✅ Added responsive padding for better mobile experience

## Deployment Steps

### Step 1: Build the Project
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### Step 2: Test Locally (Optional)
```bash
npm run preview
```
Open http://localhost:4173/Movies/ to test the production build locally.

### Step 3: Deploy to GitHub Pages
```bash
npm run deploy
```
This command will:
1. Build the project (`predeploy` script)
2. Push the `dist` folder to the `gh-pages` branch
3. Make it available at https://Bibek478.github.io/Movies

### Step 4: Enable GitHub Pages (First Time Only)
1. Go to your GitHub repository: https://github.com/Bibek478/Movies
2. Click on **Settings** → **Pages**
3. Under "Source", select branch: `gh-pages`
4. Keep the folder as `/ (root)`
5. Click **Save**

The site will be live in a few minutes at: **https://Bibek478.github.io/Movies**

## Environment Variables

⚠️ **Important**: Make sure your `.env` file or environment variables are set up:

```env
VITE_TMB_API_KEY=your_tmdb_api_key_here
```

Note: GitHub Pages is a static hosting service, so environment variables need to be built into the app during deployment. The API key will be exposed in the frontend code. This is normal for client-side API calls, but make sure you're using a TMDB API key that's restricted to your domain.

## Troubleshooting

### Issue: Blank page after deployment
**Solution**: Check browser console for errors. Verify the base path is correct in `vite.config.js`.

### Issue: Assets not loading (404 errors)
**Solution**: All assets should have `/Movies/` prefix. Check the browser network tab.

### Issue: Routing doesn't work (404 on refresh)
**Solution**: Ensure `404.html` and the script in `index.html` are present.

### Issue: API Key not working
**Solution**: Rebuild the project with the correct `VITE_TMB_API_KEY` in `.env` file.

## Post-Deployment Verification

After deployment, test these features:
- ✅ Home page loads correctly
- ✅ Search functionality works
- ✅ Movies display with images
- ✅ Add to watchlist works
- ✅ Navigate to Watchlist page
- ✅ Remove from watchlist works
- ✅ Refresh page - watchlist persists
- ✅ Direct URL to /Movies/watchlist works

## Update and Redeploy

Whenever you make changes:
```bash
git add .
git commit -m "Your commit message"
git push origin main
npm run deploy
```

The `npm run deploy` command handles the GitHub Pages deployment separately from your main branch.

## Repository Information

- **Repository**: https://github.com/Bibek478/Movies
- **Live Site**: https://Bibek478.github.io/Movies
- **Branch for Code**: `main`
- **Branch for Deployment**: `gh-pages` (auto-created by gh-pages package)

---

**Status**: ✅ Ready for Deployment

Run `npm run deploy` to deploy your app!
