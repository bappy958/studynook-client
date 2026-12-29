import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthSafe } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, LogOut, User, Plus, BookOpen } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' },
];

export default function Navbar() {
  const { user, isAuthenticated, logout, isCheckingAuth } = useAuthSafe();
  const { toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border-default bg-bg-default/95 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 font-serif text-2xl font-bold text-ink-default"
          >
            <span className="text-brass-default">Study</span><span>Nook</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                state={{ from: location.pathname }}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to ? 'text-ink-default' : 'text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/add-room" className="text-sm font-medium text-ink-default">
                  Add Room
                </Link>
                <Link to="/my-listings" className="text-sm font-medium text-ink-default">
                  My Listings
                </Link>
                <Link to="/my-bookings" className="text-sm font-medium text-ink-default">
                  My Bookings
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-ink-default">
                  Login
                </Link>
                <Link to="/register" className="btn-accent text-xs py-2 px-4">
                  Register
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border-default hover:bg-surface-muted transition-colors"
              aria-label="Toggle theme"
            >
              {isAuthenticated && user ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            {isAuthenticated && user ? (
              <div className="relative">
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border-default hover:bg-surface-muted transition-colors">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.name} className="w-8 h-8 rounded-full" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  <span className="hidden sm:inline text-sm font-medium text-ink-default">
                    {user.name}
                  </span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-surface-default border border-border-default rounded-xl shadow-lg py-2 z-50 animate-fade-in">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}
