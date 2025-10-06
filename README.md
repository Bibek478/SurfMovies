# Movies App

A React-based movie discovery application built with Vite and Tailwind CSS. Users can search for movies using the TMDB API, view movie details, and manage a personal watchlist stored in localStorage.

## Features
- Search for movies by title
- Browse popular movies
- Add/remove movies from a watchlist
- Responsive design with Tailwind CSS

## Setup and Run Locally

1. **Clone the repository:**
   ```
   git clone https://github.com/Bibek478/SurfMovies.git
   cd Movies
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.local` to `.env` (if not present) and ensure `VITE_TMB_API_KEY` is set with your TMDB API key.
   - Obtain a TMDB API key from [TMDB](https://www.themoviedb.org/settings/api).

4. **Run the development server:**
   ```
   npm run dev
   ```
   - Open [http://localhost:5173/Movies](http://localhost:5173/Movies) in your browser.

5. **Build for production:**
   ```
   npm run build
   npm run preview
   ```

## Deployment
The app is configured for deployment to GitHub Pages with the basename `/Movies`. Use `npm run deploy` after building.

