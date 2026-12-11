import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import AllergenHalalFilter from '../features/allergen-halal/AllergenHalalFilter.jsx'


// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const [selectedAllergens, setSelectedAllergens] = useState(() => {
    const saved = localStorage.getItem('selectedAllergens')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(
      'selectedAllergens',
      JSON.stringify(selectedAllergens)
    )
  }, [selectedAllergens])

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

  const filteredItems = items.filter((item) =>
  !item.allergens?.some((allergen) =>
    selectedAllergens.includes(allergen)
  )
)

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <AllergenHalalFilter
        selectedAllergens={selectedAllergens}
        onChange={setSelectedAllergens}
      />

      <MenuList items={filteredItems} />
    </section>
  )
}

export default VendorPage
