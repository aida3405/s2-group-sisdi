import MenuItemCard from './MenuItemCard.jsx'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items }) {
  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default MenuList
