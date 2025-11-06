import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <header className="mx-4 mt-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-dark font-bold">
            FX
          </div>
          <div>
            <div className="text-lg font-semibold">ForumX</div>
            <div className="text-xs text-gray-400">Modern discussions, beautifully simple</div>
          </div>
        </Link>

        <div className="flex-1 mx-6">
          <div className="relative">
            <input
              placeholder="Search discussions, tags or users"
              className="w-full bg-dark/60 placeholder-gray-400 text-light rounded-lg py-2 px-4 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent text-dark px-3 py-1 rounded-lg text-sm">
              Search
            </button>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          {token ? (
            <>
              <Link
                to="/create"
                className="hidden md:inline-block bg-gradient-to-r from-accent to-primary text-dark px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Create Post
              </Link>
              
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent text-sm flex items-center justify-center border-2 border-accent/20">
                    {user.username ? user.username[0].toUpperCase() : 'U'}
                  </div>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-secondary border border-gray-700 rounded-lg shadow-lg py-1">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-200 hover:bg-dark/40"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleLogout();
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-dark/40"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-dark/40 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="hidden md:inline-block bg-gradient-to-r from-accent to-primary text-dark px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Join now
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
