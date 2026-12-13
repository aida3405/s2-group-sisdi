import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import OpeningHoursBadge from "../features/opening-soldout/OpeningHoursBadge.jsx";
import AllergenHalalFilter from "../features/allergen-halal/AllergenHalalFilter.jsx";
import QueueEstimator from "../features/queue-estimator/QueueEstimator.jsx";
import { subscribeToOrdersByVendor } from "../services/orders.js";
import { useSubscription } from "../hooks/useSubscription.js";
import { estimateWaitTime } from "../features/queue-estimator/queueEstimator.js";
import ShopReviews from "../features/rating-review/ShopReviews.jsx";

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendor(id);
  const { data: orders = [] } = useSubscription(
    subscribeToOrdersByVendor,
    [id],
    [],
  );
  const [selectedAllergens, setSelectedAllergens] = useState(() => {
    const saved = localStorage.getItem("selectedAllergens");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "selectedAllergens",
      JSON.stringify(selectedAllergens),
    );
  }, [selectedAllergens]);

  if (loading) return <Loading />;
  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  }

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called “{id}”. <Link to="/">Back to vendors</Link>
        </p>
      </section>
    );
  }

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  const filteredItems = items.filter(
    (item) =>
      !item.allergens?.some((allergen) => selectedAllergens.includes(allergen)),
  );

  const waitTime = estimateWaitTime(orders, vendor.prepMinutes ?? 5);

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <QueueEstimator waitTime={waitTime} />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
          marginTop: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        <p className="muted" style={{ margin: 0 }}>
          {vendor.location}
        </p>
        <OpeningHoursBadge
          vendorId={vendor.id}
          fallbackIsOpen={vendor.isOpen}
          fallbackOpenHours={vendor.openHours}
          showStatus={false}
        />
      </div>
      <MenuList items={items} />
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <AllergenHalalFilter
        selectedAllergens={selectedAllergens}
        onChange={setSelectedAllergens}
      />

      <MenuList items={filteredItems} />
      {/*2418900 - Rating and Reviews */}
      <ShopReviews vendorId={vendor.id} />
    </section>
  );
}

export default VendorPage;
