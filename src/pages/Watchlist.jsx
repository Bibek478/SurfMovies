import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

const Watchlist = () => {
  const navigate = useNavigate();
  const { watchlist } = useWatchlist();

  return (
    <main>
      <div className="pattern" />
      
      <div className="wrapper">
        <header>
          <h1>
            My <span className="text-gradient">Watchlist</span>
          </h1>
        </header>

        <section className="all-movies">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
            <h2>
              {watchlist.length > 0 
                ? `${watchlist.length} ${watchlist.length === 1 ? 'Movie' : 'Movies'} in Watchlist` 
                : 'No Movies in Watchlist'}
            </h2>
            <button
              onClick={() => navigate('/')}
              className="px-4 sm:px-6 py-2 rounded-lg font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors text-sm sm:text-base whitespace-nowrap"
            >
              ← Back to Home
            </button>
          </div>

          {watchlist.length > 0 ? (
            <ul>
              {watchlist.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          ) : (
            <div className="text-center mt-10">
              <p className="text-gray-100 text-lg">
                Your watchlist is empty. Start adding movies you want to watch!
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Watchlist;
