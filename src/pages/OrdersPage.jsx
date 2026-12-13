import { useState } from "react";
import { Link } from "react-router";
import { useMyOrders } from "../hooks/useMyOrders.js";
import { useAuth } from "../hooks/useAuth.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import OrderStatus from "../components/OrderStatus.jsx";
import OrderActions from "../components/OrderActions.jsx";
/*2418900 - Rating and Reviews */
import RatingForm from "../features/rating-review/RatingForm.jsx";
import { useMyReviewedOrders } from "../features/rating-review/useRatings.js";

function OrdersPage() {
  const { orders, loading, error } = useMyOrders();
  /*2418900 - Rating and Reviews */
  const { user } = useAuth();
  const reviewedMap = useMyReviewedOrders(user?.uid);
  const [ratingOrder, setRatingOrder] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  function handleRateSuccess() {
    setRatingOrder(null);
    setSuccessMsg("Successfully rated! Thank you for your review.");
    setTimeout(() => setSuccessMsg(""), 3500);
  }

  if (loading) return <Loading />;
  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  }
  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>

      {successMsg && (
        <p
          className="status open"
          style={{ marginBottom: "0.75rem", padding: "0.5rem 0.9rem" }}
        >
          ✓ {successMsg}
        </p>
      )}

      <ul className="order-list">
        {orders.map((order) => {
          const existingReview = reviewedMap[order.id];

          return (
            <li key={order.id} className="card">
              <div className="row order-header">
                <p className="cart-name">
                  Pickup {order.pickupTime} · Mahallah {order.mahallah}
                </p>

                {order.status === "Collected" &&
                  (existingReview ? (
                    <span className="tag" title={existingReview.review}>
                      ★ {existingReview.rating}/5 Rated
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-small"
                      onClick={() => setRatingOrder(order)}
                    >
                      Rate
                    </button>
                  ))}
              </div>

              <p className="muted">
                {order.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}
              </p>
              <p className="muted">
                Place{" "}
                {order.createdAt?.toDate
                  ? order.createdAt.toDate().toLocaleString("en-MY")
                  : "just now"}
              </p>
              <p className="price">RM {order.total.toFixed(2)}</p>
              <OrderStatus status={order.status} />
              <OrderActions order={order} />
            </li>
          );
        })}
      </ul>

      {ratingOrder && (
        <RatingForm
          order={ratingOrder}
          user={user}
          onClose={() => setRatingOrder(null)}
          onSuccess={handleRateSuccess}
        />
      )}
    </section>
  );
}

export default OrdersPage;
