import { Link } from 'react-router-dom';
import './MyListings.css';

function MyListings() {
  // Real listings will be loaded from MongoDB later
  const listings = [];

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

        {listings.length === 0 ? (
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
                  <button type="button" disabled>Edit</button>
                  <button type="button" disabled>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyListings;
