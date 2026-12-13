import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useSubscription } from "../hooks/useSubscription.js";
import { subscribeToMyVendor } from "../services/vendors.js";
import VendorOrders from "../components/VendorOrders.jsx";
import MenuManager from "../components/MenuManager.jsx";
import { Loading } from "../components/Status.jsx";
import OpeningHoursEditor from "../features/opening-soldout/OpeningHoursEditor.jsx";
import ShopReviews from "../features/rating-review/ShopReviews.jsx"; /*2418900 - Rating and Reviews */

function DashboardPage() {
  const { user } = useAuth();
  const { data: vendor, loading } = useSubscription(subscribeToMyVendor, [
    user?.uid,
  ]);
  if (loading) return <Loading />;
  if (!vendor)
    return (
      <p className="muted">
        You do not own a shop yet. <Link to="/become-vendor">Apply</Link>
      </p>
    );
  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>
      <OpeningHoursEditor vendorId={vendor.id} />
      <VendorOrders ownerUid={user.uid} />
      <MenuManager vendorId={vendor.id} />
      {/*2418900 - Rating and Reviews */}
      <ShopReviews vendorId={vendor.id} />
    </section>
  );
}

export default DashboardPage;
