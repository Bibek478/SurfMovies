import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

const Watchlist = () => {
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
          <h2>
            {watchlist.length > 0 
              ? `${watchlist.length} ${watchlist.length === 1 ? 'Movie' : 'Movies'} in Watchlist` 
              : 'No Movies in Watchlist'}
          </h2>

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
