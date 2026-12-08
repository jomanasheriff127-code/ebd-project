import { useState, useEffect, useRef } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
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
  const menuRef = useRef(null);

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

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        menuRef.current.removeAttribute('open');
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const closeMenu = () => {
    menuRef.current?.removeAttribute('open');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('auth-change'));
    closeMenu();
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
            <details className="account-menu" ref={menuRef}>
              <summary className="account-menu-trigger">
                My Account <span>⌄</span>
              </summary>

              <div className="account-dropdown">
                <Link to="/my-listings" onClick={closeMenu}>
                  My Listings
                </Link>

                <Link to="/add-listing" onClick={closeMenu}>
                  + Add Listing
                </Link>

                <Link to="/incoming-requests" onClick={closeMenu}>
                  Incoming Requests
                </Link>

                <Link to="/my-rentals" onClick={closeMenu}>
                  My Rentals
                </Link>

                <div className="account-menu-divider"></div>

                <button
                  type="button"
                  className="account-logout"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </div>
            </details>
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
    element={
      isLoggedIn
        ? <RequestRental />
        : <Navigate to="/login" replace />
    }
  />

  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route
    path="/add-listing"
    element={
      isLoggedIn
        ? <AddListing />
        : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/my-listings"
    element={
      isLoggedIn
        ? <MyListings />
        : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/incoming-requests"
    element={
      isLoggedIn
        ? <IncomingRequests />
        : <Navigate to="/login" replace />
    }
  />

  <Route
    path="/my-rentals"
    element={
      isLoggedIn
        ? <MyRentals />
        : <Navigate to="/login" replace />
    }
  />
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
