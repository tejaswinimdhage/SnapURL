import { NavLink, Link, useNavigate } from 'react-router-dom';
import { LinkIcon, LogOut } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useAuthStore } from '../store/authStore';

const getNavLinkClass = ({ isActive }) => {
  const commonClasses =
    'text-sm font-medium transition-colors hover:text-primary';
  return isActive
    ? `${commonClasses} text-foreground`
    : `${commonClasses} text-foreground/60`;
};

const Navigation = () => {
  const { isAuthenticated, logout } = useAuthStore();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-7xl items-center justify-between mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
            <LinkIcon className="h-6 w-6 text-primary" />
            <span className="font-bold hidden sm:inline-block">SnapURL</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className={getNavLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/" className={getNavLinkClass}>
                  Shortener
                </NavLink>
              </>
            ) : (
              <NavLink to="/" className={getNavLinkClass}>
                Home
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navigation;