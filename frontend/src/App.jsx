
import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from 'react-router-dom';

import Home from './pages/Home';
import Explore from './pages/Explore';
import RequestRental from './pages/RequestRental';
import Login from './pages/Login';
import Register from './pages/Register';
import AddListing from './pages/AddListing';
import MyListings from './pages/MyListings';
import IncomingRequests from './pages/IncomingRequests';
import MyRentals from './pages/MyRentals';
import './App.css';

function AppContent() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!sessionStorage.getItem('token')
  );

  useEffect(() => {
    const updateAuth = () => {
      setIsLoggedIn(!!sessionStorage.getItem('token'));
    };

    window.addEventListener('auth-change', updateAuth);

    return () => {
      window.removeEventListener('auth-change', updateAuth);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="logo" id="project-name">
          Rentique.
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <a href="/#about">About</a>
        </nav>

        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <Link to="/my-listings" className="login-btn">
                My Listings
              </Link>

              <Link to="/add-listing" className="login-btn">
                Add Listing
              </Link>

              <Link to="/incoming-requests" className="login-btn">
                Requests
              </Link>

              <Link to="/my-rentals" className="login-btn">
                My Rentals
              </Link>

              <button
                type="button"
                className="join-btn"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Log In
              </Link>

              <Link to="/register" className="join-btn">
                Join Rentique
              </Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route
            path="/request-rental/:listingId"
            element={<RequestRental />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add-listing" element={<AddListing />} />
          <Route path="/my-listings" element={<MyListings />} />
          <Route
            path="/incoming-requests"
            element={<IncomingRequests />}
          />
          <Route path="/my-rentals" element={<MyRentals />} />
        </Routes>
      </main>

      <footer className="footer">
        <span className="footer-logo">Rentique.</span>
        <p>Style is meant to be shared.</p>
        <small>© 2026 Rentique. All rights reserved.</small>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
