// Feature: Ratings and Reviews
// Owner: 2418900
import { useState } from "react";
import { submitRatingReview } from "./useRatings.js";

function RatingForm({ order, user, onClose, onSuccess }) {
  const [values, setValues] = useState({ rate: 0, review: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (values.rate < 1) {
      setError("Please select a star rating.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await submitRatingReview(user, order, values);
      if (onSuccess) {
        onSuccess();
      } else {
        onClose();
      }
    } catch (err) {
      setError(
        "Could not submit review. Make sure this order is not already rated.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content rating-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="rating-close-btn"
          aria-label="Close popup"
          onClick={onClose}
        >
          ✕
        </button>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <h3>Rate: {order.vendorName}</h3>

          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className={`star-btn ${star <= values.rate ? "active" : ""}`}
                onClick={() => setValues((prev) => ({ ...prev, rate: star }))}
              >
                ★
              </button>
            ))}
          </div>

          <textarea
            className="rating-textarea"
            name="review"
            rows={3}
            placeholder="Write your review here..."
            value={values.review}
            onChange={handleChange}
            maxLength={300}
            required
          />

          {error && <p className="field-error">{error}</p>}

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RatingForm;
