import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import OpeningHoursBadge from '../features/opening-soldout/OpeningHoursBadge.jsx'

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)

  if (loading) return <Loading />
  if (error) {
    return <ErrorMessage message={error} onRetry={() =>
      window.location.reload()} />
  }

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”. <Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null
  }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
      <p className="muted" style={{ margin: 0}}>{vendor.location}</p> 
      <OpeningHoursBadge vendorId={vendor.id} fallbackIsOpen={vendor.isOpen} fallbackOpenHours={vendor.openHours} showStatus={false} />
      </div>
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage
