import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendor } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'
/*2419134-Opening Hours and Sold Out*/
import OpeningHoursEditor from '../features/opening-soldout/OpeningHoursEditor.jsx'
import { useOpeningHoursMeta } from '../features/opening-soldout/useOpeningHoursMeta.js'
/*2418900-Rating and Reviews*/
import ShopReviews from '../features/rating-review/ShopReviews.jsx'

function DashboardPage() {
  const { user } = useAuth()
  const { data: vendor, loading, fromCache } = useSubscription(subscribeToMyVendor, [
    user?.uid,
  ])
  const meta = useOpeningHoursMeta()
  if (loading) return <Loading />
  if (!vendor)
    return (
      <p className="muted">
        You do not own a shop yet. <Link to="/become-vendor">Apply</Link>
      </p>
    )
  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>
      {fromCache && <p className="cache-note">Saved copy from your last visit.</p>}
      <p className="muted">{meta.notes.offlineHours}</p>
      <OpeningHoursEditor vendorId={vendor.id} />
      <VendorOrders ownerUid={user.uid} />
      <MenuManager vendorId={vendor.id} />
      {/*2418900 - Rating and Reviews */}
      <ShopReviews vendorId={vendor.id} />
    </section>
  )
}

export default DashboardPage