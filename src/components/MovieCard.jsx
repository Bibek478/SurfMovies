import { useWatchlist } from '../context/WatchlistContext';

const MovieCard = ({movie}) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { id, title, vote_average, poster_path, release_date, original_language } = movie;
  const inWatchlist = isInWatchlist(id);

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="movie-card">
      <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : `/Movies/No-Poster.png` } alt={title}/>
      <div className="mt-4">
        <h3>{title}</h3>
        <div className="content">
            <div className="rating">
                <img src="/Movies/star.svg" alt="Star Icon" />
                <p>{vote_average ? vote_average.toFixed(1) : 'N/A' }</p>
            </div>
            <span>•</span>
            <p className="lang">{original_language}</p>
            <span>•</span>
            <p className="year">{release_date ? release_date.split('-')[0] : 'N/A'}</p>
        </div>
        <button
          onClick={handleWatchlistToggle}
          className={`mt-4 w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
            inWatchlist
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {inWatchlist ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard
