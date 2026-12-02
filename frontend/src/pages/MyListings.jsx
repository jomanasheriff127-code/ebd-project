import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyListings.css';


function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

const [editForm, setEditForm] = useState({
  title: '',
  category: '',
  size: '',
  condition: '',
  imageUrl: '',
  pricePerDay: ''
});

  useEffect(() => {
    const fetchMyListings = async () => {
      const token = sessionStorage.getItem('token');

      if (!token) {
        setError('Please log in to view your listings.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          'http://localhost:3000/api/listings/mine',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load listings');
        }

        setListings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyListings();
  }, []);

const handleEdit = (listing) => {
  setEditingId(listing._id);

  setEditForm({
    title: listing.title || '',
    category: listing.category || '',
    size: listing.size || '',
    condition: listing.condition || '',
    imageUrl: listing.imageUrl || '',
    pricePerDay: listing.pricePerDay ?? ''
  });
};

const handleSaveEdit = async (e) => {
  e.preventDefault();

  const token = sessionStorage.getItem('token');

  if (!token) {
    alert('Please log in to edit a listing.');
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:3000/api/listings/${editingId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...editForm,
          pricePerDay: Number(editForm.pricePerDay)
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not update listing.');
      return;
    }

    setListings((previousListings) =>
      previousListings.map((listing) =>
        listing._id === editingId ? data : listing
      )
    );

    setEditingId(null);
    alert('Listing updated successfully!');
  } catch (error) {
    alert('Could not connect to the server.');
  }
};

const handleDelete = async (listingId) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this listing? This cannot be undone.'
  );

  if (!confirmed) return;

  const token = sessionStorage.getItem('token');

  if (!token) {
    alert('Please log in to delete a listing.');
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:3000/api/listings/${listingId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not delete listing.');
      return;
    }

    setListings((previousListings) =>
      previousListings.filter(
        (listing) => listing._id !== listingId
      )
    );

    alert('Listing deleted successfully!');
  } catch (error) {
    alert('Could not connect to the server.');
  }
};

  return (
    <section className="my-listings-page">
      <div className="my-listings-header">
        <p className="eyebrow">RENTIQUE / YOUR COLLECTION</p>
        <h1>Your wardrobe, your listings.</h1>
        <p>
          Manage the pieces you've shared with the Rentique community.
        </p>
      </div>

      <div className="my-listings-content">
        <div className="my-listings-toolbar">
          <div>
            <p className="eyebrow">YOUR WARDROBE</p>
            <h2>My Listings</h2>
            <p>
              {listings.length} {listings.length === 1 ? 'piece' : 'pieces'} listed
            </p>
          </div>

          <Link to="/add-listing" className="dark-btn">
            + Add New Listing
          </Link>
        </div>

        {loading ? (
         <p>Loading your listings...</p>
        ) : error ? (
         <p role="alert">{error}</p>
        ) : listings.length === 0 ? (
          <div className="my-listings-empty">
            <span className="my-listings-symbol">✦</span>
            <h3>Your collection starts here.</h3>
            <p>
              You haven't listed any fashion pieces yet.
              Share your first item and give it a second story.
            </p>

            <Link to="/add-listing" className="dark-btn">
              List Your First Item
            </Link>
          </div>
        ) : (
          <div className="my-listings-grid">
            {listings.map((listing) => (
              <div className="my-listing-card" key={listing._id}>
                {listing.imageUrl && (
                  <img src={listing.imageUrl} alt={listing.title} />
                )}

                <h3>{listing.title}</h3>
                <p>{listing.category} · Size {listing.size}</p>
                <p>EGP {listing.pricePerDay} / day</p>

                <div className="my-listing-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(listing)}
                >
                    Edit
                   </button>
                  <button
                   type="button"
                   onClick={() => handleDelete(listing._id)}
                  >
                    Delete
                  </button>
                </div>
        
{editingId === listing._id && (
  <form
  className="my-listing-edit-form"
  onSubmit={handleSaveEdit}
>
    <label>
      Item Name
      <input
        type="text"
        value={editForm.title}
        onChange={(e) =>
          setEditForm({ ...editForm, title: e.target.value })
        }
        required
      />
    </label>

    <label>
      Category
      <select
        value={editForm.category}
        onChange={(e) =>
          setEditForm({ ...editForm, category: e.target.value })
        }
        required
      >
        <option value="Dresses">Dresses</option>
        <option value="Bags">Bags</option>
        <option value="Accessories">Accessories</option>
      </select>
    </label>

    <label>
      Size
      <input
        type="text"
        value={editForm.size}
        onChange={(e) =>
          setEditForm({ ...editForm, size: e.target.value })
        }
        required
      />
    </label>

    <label>
      Condition
      <select
        value={editForm.condition}
        onChange={(e) =>
          setEditForm({ ...editForm, condition: e.target.value })
        }
        required
      >
        <option value="New">New</option>
        <option value="Like new">Like new</option>
        <option value="Excellent">Excellent</option>
        <option value="Good">Good</option>
        <option value="Fair">Fair</option>
      </select>
    </label>

    <label>
      Price per Day (EGP)
      <input
        type="number"
        min="0"
        value={editForm.pricePerDay}
        onChange={(e) =>
          setEditForm({ ...editForm, pricePerDay: e.target.value })
        }
        required
      />
    </label>

    <label>
      Image URL
      <input
        type="url"
        value={editForm.imageUrl}
        onChange={(e) =>
          setEditForm({ ...editForm, imageUrl: e.target.value })
        }
        placeholder="https://example.com/image.jpg"
      />
    </label>

    <div className="my-listing-actions">
      <button type="submit">Save Changes</button>

      <button
        type="button"
        onClick={() => setEditingId(null)}
      >
        Cancel
      </button>
    </div>
  </form>
)}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyListings;
