import { Link, useLocation } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';

const Navigation = () => {
  const location = useLocation();
  const { watchlist } = useWatchlist();

  return (
    <nav className="wrapper">
      <div className="flex items-center justify-between py-6">
        <Link to="/">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
        </Link>
        
        <div className="flex gap-6">
          <Link
            to="/"
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              location.pathname === '/'
                ? 'bg-indigo-600 text-white'
                : 'bg-light-100/10 text-light-100 hover:bg-light-100/20'
            }`}
          >
            Home
          </Link>
          <Link
            to="/watchlist"
            className={`px-6 py-2 rounded-lg font-semibold transition-colors relative ${
              location.pathname === '/watchlist'
                ? 'bg-indigo-600 text-white'
                : 'bg-light-100/10 text-light-100 hover:bg-light-100/20'
            }`}
          >
            Watchlist
            {watchlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {watchlist.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
