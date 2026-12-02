
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Explore() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/listings');

        if (!response.ok) {
          throw new Error('Could not load listings');
        }

        const data = await response.json();
        setListings(data);
      } catch (err) {
        setError('Could not connect to Rentique. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || listing.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="explore-page">
      <section className="explore-banner">
        <p className="eyebrow">THE RENTIQUE COLLECTION</p>
        <h1>Discover your next statement.</h1>
        <p>
          Beautiful fashion, new possibilities, endless occasions.
        </p>
      </section>

      <section className="explore-content">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2>The Collection</h2>
          </div>
          <p>Discover something worth wearing.</p>
        </div>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search for items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Dresses">Dresses</option>
            <option value="Bags">Bags</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        {loading ? (
          <div className="empty-collection">
            <p>Loading the collection...</p>
          </div>
        ) : error ? (
          <div className="empty-collection">
            <h3>Something went wrong.</h3>
            <p>{error}</p>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="empty-collection">
            <div className="empty-symbol">✦</div>
            <h3>
              {listings.length === 0
                ? 'Something beautiful is coming.'
                : 'No matching pieces found.'}
            </h3>
            <p>
              {listings.length === 0
                ? 'Our rental collection will appear here when listings are added to Rentique.'
                : 'Try a different search or category.'}
            </p>
          </div>
        ) : (
          <div className="listing-grid">
            {filteredListings.map((listing) => (
              <div className="listing-card" key={listing._id}>
                <div className="listing-card-image">
                  {listing.imageUrl ? (
                    <img src={listing.imageUrl} alt={listing.title} />
                  ) : (
                    <span>RENTIQUE</span>
                  )}
                </div>

                <div className="listing-card-info">
                  <p className="eyebrow">{listing.category}</p>
                  <h3>{listing.title}</h3>
                  <p>
                    Size {listing.size} · {listing.condition}
                  </p>
                  <strong>
                    EGP {listing.pricePerDay} / day
                  </strong>

                  <Link
                    to={`/request-rental/${listing._id}`}
                    className="dark-btn"
                  >
                    Request to Rent
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Explore;
