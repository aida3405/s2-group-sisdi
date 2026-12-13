// Feature: Ratings and Reviews
// Owner: 2418900
import { useRatings } from "./useRatings.js";

function ShopReviews({ vendorId }) {
  const { reviews } = useRatings(vendorId);

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <section style={{ marginTop: "1.5rem" }}>
      <h3 className="section-title">
        Customer Reviews{" "}
        {avgRating
          ? `(${avgRating} ★ · ${reviews.length})`
          : "(No reviews yet)"}
      </h3>

      {reviews.length === 0 ? (
        <p className="muted">No ratings yet for this shop.</p>
      ) : (
        <ul className="order-list">
          {reviews.map((rev) => (
            <li key={rev.id} className="card">
              <div className="row">
                <strong>{rev.studentName || "Student"}</strong>
                <span style={{ color: "#f59e0b", fontWeight: 700 }}>
                  {"★".repeat(rev.rating)}
                  {"☆".repeat(5 - rev.rating)}
                </span>
              </div>
              <p className="muted">{rev.review}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ShopReviews;
