import { useState } from 'react';
import './AddListing.css';

function AddListing() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    size: '',
    condition: '',
    imageUrl: '',
    pricePerDay: ''
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  const token = sessionStorage.getItem('token');

  if (!token) {
    alert('Please log in before adding a listing.');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/listings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...form,
        pricePerDay: Number(form.pricePerDay)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not create listing');
      return;
    }

    alert('Your fashion item was listed successfully!');

    setForm({
      title: '',
      category: '',
      size: '',
      condition: '',
      imageUrl: '',
      pricePerDay: ''
    });
  } catch (error) {
    alert('Could not connect to the server.');
  }
};

  return (
    <section className="listing-page">
      <div className="listing-header">
        <p className="eyebrow">RENTIQUE / YOUR WARDROBE</p>
        <h1>Give your wardrobe a second story.</h1>
        <p>
          Have something beautiful sitting in your closet?
          Share it with someone who will love wearing it.
        </p>
      </div>

      <div className="listing-container">
        <div className="listing-form-header">
          <span>01 / THE DETAILS</span>
          <h2>Tell us about your piece.</h2>
          <p>
            A few details are all it takes to get started.
          </p>
        </div>

        <form className="listing-form" onSubmit={handleSubmit}>
          <div className="listing-field">
            <label htmlFor="title">Item Name</label>
            <input
              id="title"
              name="title"
              placeholder="e.g. Black Satin Evening Dress"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="listing-row">
            <div className="listing-field">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Dresses">Dresses</option>
                <option value="Bags">Bags</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div className="listing-field">
              <label htmlFor="size">Size</label>
              <select
                id="size"
                name="size"
                value={form.size}
                onChange={handleChange}
                required
              >
                <option value="">Select size</option>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="One Size">One Size</option>
              </select>
            </div>
          </div>

          <div className="listing-row">
            <div className="listing-field">
              <label htmlFor="condition">Condition</label>
              <select
                id="condition"
                name="condition"
                value={form.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select condition</option>
                <option value="New">New</option>
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
              </select>
            </div>

            <div className="listing-field">
              <label htmlFor="pricePerDay">
                Rental Price / Day (EGP)
              </label>
              <input
                id="pricePerDay"
                type="number"
                min="0"
                name="pricePerDay"
                placeholder="e.g. 350"
                value={form.pricePerDay}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="listing-field">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={form.imageUrl}
              onChange={handleChange}
            />
            <small>
              Add a link to a photo of your fashion piece.
            </small>
          </div>

          <div className="listing-bottom">
            <p>
              Your piece deserves another moment.
              Make sure the details are accurate.
            </p>

            <button type="submit" className="dark-btn">
              List Your Item →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default AddListing;
