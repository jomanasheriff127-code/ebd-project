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

    const rentalListingId =
        completedRental?.listingId?._id ||
        completedRental?.listingId;

    const rentalRenterId =
        completedRental?.renterId?._id ||
        completedRental?.renterId;

    const canReview =
        token &&
        currentUserId &&
        completedRental?._id &&
        completedRental.status === 'returned' &&
        String(rentalListingId) === String(listingId) &&
        String(rentalRenterId) === String(currentUserId);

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
                    key={completedRental._id}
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