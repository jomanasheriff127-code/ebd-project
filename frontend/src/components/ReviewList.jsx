import { useState, useEffect } from 'react';
import ReviewForm from './ReviewForm';

function ReviewList({ listingId, currentUserId, token, refreshKey }) {
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [editingReview, setEditingReview] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchReviews = async () => {
        setLoading(true);

        try {
            const response = await fetch(
                `http://localhost:3000/api/reviews/listing/${listingId}`
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setReviews(data.reviews);
            setAverageRating(data.averageRating);
            setTotalReviews(data.totalReviews);
            setMessage('');

        } catch (error) {
            setMessage('Unable to load reviews.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (listingId) {
            fetchReviews();
        } else {
            setLoading(false);
        }
    }, [listingId, refreshKey]);

    const deleteReview = async (reviewId) => {
        if (!window.confirm('Are you sure you want to delete this review?')) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/reviews/${reviewId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setEditingReview(null);
            fetchReviews();

        } catch (error) {
            setMessage('Unable to delete review.');
        }
    };

    return (
        <section className="review-list">
            <h2>Customer Reviews</h2>

            {loading ? (
                <p>Loading reviews...</p>
            ) : (
                <>
                    <div className="average-rating">
                        <h3>{averageRating.toFixed(1)} / 5</h3>

                        <span style={{ color: '#D4AF37', fontSize: '24px' }}>
                            {'★'.repeat(Math.round(averageRating))}
                            {'☆'.repeat(5 - Math.round(averageRating))}
                        </span>

                        <p>Based on {totalReviews} reviews</p>
                    </div>

                    {reviews.length === 0 && (
                        <p>No reviews yet.</p>
                    )}

                    {reviews.map((review) => (
                        <div
                            key={review._id}
                            className="review-card"
                            style={{
                                borderBottom: '1px solid #ddd',
                                padding: '15px 0'
                            }}
                        >
                            <strong>Customer</strong>

                            <p style={{ color: '#D4AF37' }}>
                                {'★'.repeat(review.rating)}
                                {'☆'.repeat(5 - review.rating)}
                            </p>

                            <p>{review.comment}</p>

                            {review.createdAt && (
                                <small>
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </small>
                            )}

                            {token && currentUserId &&
                                String(currentUserId) === String(review.reviewerId) && (
                                <div>
                                    <button
                                        onClick={() => setEditingReview(review)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteReview(review._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}

                            {editingReview?._id === review._id && (
                                <>
                                    <ReviewForm
                                        review={editingReview}
                                        token={token}
                                        onReviewSaved={() => {
                                            setEditingReview(null);
                                            fetchReviews();
                                        }}
                                    />

                                    <button
                                        onClick={() => setEditingReview(null)}
                                    >
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>
                    ))}
                </>
            )}

            {message && <p role="status">{message}</p>}
        </section>
    );
}

export default ReviewList;