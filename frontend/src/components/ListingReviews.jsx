import { useState } from 'react';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

function ListingReviews({
    listingId,
    currentUserId,
    token,
    completedRental
}) {
    const [refreshKey, setRefreshKey] = useState(0);

    const canReview =
        token &&
        currentUserId &&
        completedRental &&
        completedRental.status === 'returned' &&
        String(completedRental.listingId) === String(listingId) &&
        String(completedRental.renterId) === String(currentUserId);

    return (
        <section className="listing-reviews">
            <ReviewList
                listingId={listingId}
                currentUserId={currentUserId}
                token={token}
                refreshKey={refreshKey}
            />

            {canReview ? (
                <ReviewForm
                    rentalId={completedRental._id}
                    token={token}
                    onReviewSaved={() => {
                        setRefreshKey(previous => previous + 1);
                    }}
                />
            ) : (
                <p>
                    You must complete a rental of this item
                    before writing a review.
                </p>
            )}
        </section>
    );
}

export default ListingReviews;