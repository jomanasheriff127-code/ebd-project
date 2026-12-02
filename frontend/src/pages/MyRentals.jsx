import { useEffect, useState } from 'react';
import './MyRentals.css';
import ListingReviews from '../components/ListingReviews';

const API_URL = 'http://localhost:3000/api/pickup-returns';

function MyRentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const token = sessionStorage.getItem('token');

        if (!token) {
          setError('Please log in to view your rentals.');
          return;
        }

        const payload = JSON.parse(
          atob(token.split('.')[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/'))
        );

        setCurrentUserId(payload.userId);

        
const [requestsResponse, pickupResponse] = await Promise.all([
  fetch('http://localhost:3000/api/rentals/my', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }),
  fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
]);

if (!requestsResponse.ok || !pickupResponse.ok) {
  throw new Error('Failed to load rentals');
}

const myRequests = await requestsResponse.json();
const pickupRentals = await pickupResponse.json();

// Combine both sources, without duplicate rentals
const combined = new Map();

[...myRequests, ...pickupRentals].forEach((rental) => {
  combined.set(rental._id, rental);
});

setRentals(Array.from(combined.values()));

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRentals();
  }, []);

  const updateRentalStatus = async (id, action) => {
    try {
      const token = sessionStorage.getItem('token');

      const response = await fetch(`${API_URL}/${id}/${action}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update rental');
      }

      setRentals((previous) =>
        previous.map((rental) =>
          rental._id === id
            ? {
                ...rental,
                status: data.rental.status,
                pickupDate: data.rental.pickupDate,
                returnDate: data.rental.returnDate
              }
            : rental
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="rentals-page">
      <h1>Manage Pickups and Returns</h1>

      <p>
        View approved rentals and track item pickups
        and returns.
      </p>

      <h2>My Rentals</h2>
      <p>Track your rentals from approval to return.</p>

      {loading && <p>Loading rentals...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && rentals.length === 0 && (
        <p>No rentals to manage yet.</p>
      )}

      {!loading && !error && rentals.map((rental) => (
        <div key={rental._id} className="rental-card">

          <h3>{rental.listingId?.title || 'Rental Item'}</h3>

          <p>Renter: {rental.renterId?.name}</p>

          <p>
            Start Date: {new Date(rental.startDate).toLocaleDateString()}
          </p>

          <p>
            End Date: {new Date(rental.endDate).toLocaleDateString()}
          </p>

          <p>Total Price: {rental.totalPrice} EGP</p>

          {rental.pickupDate && (
            <p>
              Pickup Date: {new Date(rental.pickupDate).toLocaleString()}
            </p>
          )}

          {rental.returnDate && (
            <p>
              Return Date: {new Date(rental.returnDate).toLocaleString()}
            </p>
          )}

          <p>
            Status:{" "}
            <span className={`rental-status ${rental.status}`}>
              {rental.status}
            </span>
          </p>

          {rental.listingId?.ownerId !== currentUserId &&
            rental.status === 'approved' && (
              <p>Waiting for the owner to confirm pickup.</p>
          )}

          {rental.listingId?.ownerId !== currentUserId &&
            rental.status === 'active' && (
              <p>Waiting for the owner to confirm return.</p>
          )}

          {rental.status === 'approved' &&
            currentUserId &&
            rental.listingId?.ownerId === currentUserId && (
              <button
                onClick={() => updateRentalStatus(rental._id, 'pickup')}
              >
                Confirm Pickup
              </button>
          )}

          {rental.status === 'active' &&
            currentUserId &&
            rental.listingId?.ownerId === currentUserId && (
              <button
                onClick={() => updateRentalStatus(rental._id, 'return')}
              >
                Confirm Return
              </button>
          )}

          {rental.status === 'returned' && (
            <p>Rental completed</p>
          )}

          {/* Reviews and ratings - Use Case 6 */}
          {rental.status === 'returned' &&
            currentUserId &&
            rental.listingId?._id &&
            String(rental.renterId?._id) === String(currentUserId) && (
              <ListingReviews
                listingId={rental.listingId._id}
                currentUserId={currentUserId}
                token={sessionStorage.getItem('token')}
                completedRental={rental}
              />
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}

export default MyRentals;