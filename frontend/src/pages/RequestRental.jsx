import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReviewList from '../components/ReviewList';

function RequestRental() {
  const { listingId } = useParams();

  const [listing, setListing] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`http://localhost:3000/api/listings/${listingId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Listing not found');
        }
        return response.json();
      })
      .then((data) => {
        setListing(data);
        setLoading(false);
      })
      .catch(() => {
        setMessage('Could not load this listing.');
        setLoading(false);
      });
  }, [listingId]);

  const calculateTotal = () => {
    if (!startDate || !endDate || !listing) return 0;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    return days > 0 ? days * listing.pricePerDay : 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (new Date(endDate) <= new Date(startDate)) {
      setMessage('End date must be after start date.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/rentals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('token')}`
        },
        body: JSON.stringify({
          listingId,
          startDate,
          endDate
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not submit request.');
      }

      setMessage('Your rental request was submitted successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (loading) return <p>Loading listing...</p>;
  if (!listing) return <p>{message}</p>;

  return (
    <div className="rental-request-page">
      <h1>Request to Rent</h1>

      <h2>{listing.title}</h2>
      <p>{listing.pricePerDay} EGP per day</p>

      <form onSubmit={handleSubmit}>
        <label>Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />

        <label>End Date</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />

        <h3>Estimated Total: {calculateTotal()} EGP</h3>

        <button type="submit" className="dark-btn">
          Submit Rental Request
        </button>
      </form>

      {message && <p>{message}</p>}

      {/* Customer reviews and ratings - Use Case 6 */}
      <ReviewList listingId={listingId} />

    </div>
  );
}

export default RequestRental;