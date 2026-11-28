
"use client";

import { useState } from "react";
import AppIcon from "@/shared/components/AppIcon";

type Review = {
  id: number | string;
  customerName: string;
  rating: number;
  comment?: string | null;
};

type ProductReviewsProps = {
  rating: number;
  ratingCount: number;
  reviewCount: number;
  reviews: Review[];
};

export default function ProductReviews({
  rating,
  ratingCount,
  reviewCount,
  reviews = [],
}: ProductReviewsProps) {
  const [showAll, setShowAll] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  const [selectedRating, setSelectedRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleReviewSubmit = async () => {
       
      };

  const visibleReviews = showAll
    ? reviews
    : reviews.slice(0, 3);

    
  return (
    <div className="border-t border-gray-200 pt-5">
      <h3 className="mb-5 text-lg font-semibold">
        Ratings & Reviews
      </h3>

      {/* Rating Summary */}
      <div className="grid grid-cols-1 gap-6 rounded-lg bg-gray-50 p-5 sm:grid-cols-2">

        {/* Overall Rating */}
        <div className="flex flex-col items-center justify-center border-b border-gray-200 pb-5 sm:border-b-0 sm:border-r sm:pb-0">
          <div className="flex items-center gap-2">
            <span className="text-5xl font-bold">
              {Number(rating || 0).toFixed(1)}
            </span>

            <AppIcon
              name="mdi:star"
              className="h-8 w-8 text-yellow-400"
            />
          </div>

          <div className="mt-2 flex gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <AppIcon
                key={i}
                name="mdi:star"
                className={`h-5 w-5 ${
                  i < Math.round(rating || 0)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <p className="mt-2 text-sm text-gray-600">
            {ratingCount} Ratings
          </p>

          <p className="text-sm text-gray-500">
            {reviewCount} Reviews
          </p>
        </div>

        {/* Star Breakdown */}
        <div className="flex flex-col justify-center gap-3">
           
        {[5, 4, 3, 2, 1].map((star) => {
  const count = reviews.filter(
    (review) => Math.round(Number(review.rating)) === star
  ).length;

  const percentage =
    reviews.length > 0
      ? (count / reviews.length) * 100
      : 0;

  return (
    <div key={star} className="flex items-center gap-3">
      <span className="flex w-8 items-center gap-1 text-sm text-gray-600">
        {star}
        <AppIcon
          name="mdi:star"
          className="h-4 w-4 text-yellow-400"
        />
      </span>

      <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-yellow-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <span className="w-8 text-right text-xs text-gray-500">
        {count}
      </span>
    </div>
  );
})}

        </div>
      </div>


        {/* Write a Review */}
        <div className="mt-8 border-t border-gray-200 pt-6">
        <h4 className="text-lg font-semibold">
            Write a Review
        </h4>

        <p className="mt-1 text-sm text-gray-500">
            Share your experience with this product.
        </p>

        {/* Star Selection */}
        <div className="mt-5">
            <p className="mb-2 text-sm font-medium">
            Your Rating
            </p>

            <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                key={star}
                type="button"
                onClick={() => setSelectedRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} out of 5 stars`}
                >
                <AppIcon
                    name="mdi:star"
                    className={`h-8 w-8 transition ${
                    star <= (hoverRating || selectedRating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                />
                </button>
            ))}
            </div>
        </div>

        {/* Review Comment */}
        <div className="mt-5">
            <label
            htmlFor="product-review"
            className="mb-2 block text-sm font-medium"
            >
            Your Review
            </label>

            <textarea
            id="product-review"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your product experience..."
            rows={4}
            className="w-full resize-none border border-gray-300 p-3 text-sm outline-none focus:border-gray-800"
            />
        </div>

        <button
            type="button"
            disabled={selectedRating === 0 || !comment.trim()}
            onClick={handleReviewSubmit}
            className="mt-4 bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
            Submit Review
        </button>
        </div>
      
        {/* Customer Reviews Slider */}
        <div className="mt-7">
        <div className="mb-4 flex items-center justify-between">
            <h4 className="font-semibold">
            Customer Reviews
            </h4>

            <div className="flex items-center gap-2">
            <button
                type="button"
                onClick={() =>
                setCurrentReview((prev) => Math.max(0, prev - 1))
                }
                disabled={currentReview === 0}
                className="rounded-full border p-2 disabled:opacity-30"
                aria-label="Previous review"
            >
                <AppIcon name="mdi:chevron-left" className="h-5 w-5" />
            </button>

            <button
                type="button"
                onClick={() =>
                setCurrentReview((prev) =>
                    Math.min(reviews.length - 1, prev + 1)
                )
                }
                disabled={currentReview >= reviews.length - 1}
                className="rounded-full border p-2 disabled:opacity-30"
                aria-label="Next review"
            >
                <AppIcon name="mdi:chevron-right" className="h-5 w-5" />
            </button>
            </div>
        </div>

        {reviews.length > 0 ? (
            <div className="overflow-hidden">
            <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{
                transform: `translateX(-${currentReview * 100}%)`,
                }}
            >
                {reviews.map((review) => (
                <div
                    key={review.id}
                    className="w-full shrink-0 px-1"
                >
                    <div className="rounded-lg border border-gray-200 p-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 font-semibold">
                            {review.customerName?.charAt(0) || "C"}
                        </div>

                        <span className="font-semibold">
                            {review.customerName}
                        </span>
                        </div>

                        <span className="flex items-center gap-1 rounded bg-green-50 px-2 py-1 text-sm font-semibold text-green-700">
                        {review.rating}
                        <AppIcon
                            name="mdi:star"
                            className="h-4 w-4"
                        />
                        </span>
                    </div>

                    {review.comment && (
                        <p className="mt-4 text-sm leading-6 text-gray-600">
                        {review.comment}
                        </p>
                    )}
                    </div>
                </div>
                ))}
            </div>
            </div>
        ) : (
            <p className="py-6 text-center text-sm text-gray-500">
            No reviews available.
            </p>
        )}

        <p className="mt-3 text-center text-xs text-gray-500">
            {reviews.length > 0
            ? `${currentReview + 1} of ${reviews.length} reviews`
            : ""}
        </p>
        </div>

    </div>
  );
}
