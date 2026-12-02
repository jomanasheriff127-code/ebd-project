import './Reviews.css';
import { useState, useEffect } from 'react';

function ReviewForm({ rentalId, token, review, onReviewSaved }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setRating(review ? review.rating : 0);
        setComment(review ? review.comment : '');
    }, [review]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!token) {
            setMessage('Please log in first.');
            return;
        }

        if (!review && !rentalId) {
            setMessage('A completed rental is required.');
            return;
        }

        if (rating < 1 || rating > 5) {
            setMessage('Please select a rating.');
            return;
        }

        if (!comment.trim()) {
            setMessage('Please write a comment.');
            return;
        }

        setLoading(true);

        try {
            const url = review
                ? `http://localhost:3000/api/reviews/${review._id}`
                : 'http://localhost:3000/api/reviews';

            const response = await fetch(url, {
                method: review ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    rentalId,
                    rating,
                    comment
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setMessage(review
                ? 'Review updated successfully!'
                : 'Review submitted successfully!');

            if (!review) {
                setRating(0);
                setComment('');
            }

            if (onReviewSaved) {
                onReviewSaved();
            }

        } catch (error) {
            setMessage('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="review-form" onSubmit={handleSubmit}>
            <h3>{review ? 'Edit your review' : 'Write a review'}</h3>

            <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        aria-label={`${star} stars`}
                        aria-pressed={rating === star}
                        onClick={() => setRating(star)}
                        style={{
                            color: star <= rating ? '#D4AF37' : '#CCCCCC',
                            fontSize: '32px',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        ★
                    </button>
                ))}
            </div>

            <p>{rating} out of 5 stars</p>

            <textarea
                placeholder="Tell us about your rental experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                required
            />

            <button type="submit" disabled={loading}>
                {loading
                    ? 'Saving...'
                    : review
                        ? 'Update Review'
                        : 'Submit Review'}
            </button>

            {message && <p role="status">{message}</p>}
        </form>
    );
}

export default ReviewForm;