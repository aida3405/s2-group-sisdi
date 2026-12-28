// MenuItemCard gets one item through props and reports clicks upward through onAdd.
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useFavourites } from '../features/favourites/useFavourites.js'
import { memo } from 'react'

import AllergenBadges from '../features/allergen-halal/AllergenHalalBadges.jsx'

function MenuItemCard({ item }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const { isFavourite, handleToggleFavourite } = useFavourites()

  const saved = isFavourite(item.id)
  const canOrder = Boolean(item.available) && !item.soldOut

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>

      {/* Feature: Allergen and Halal Information */}
      <AllergenBadges item={item} />

      {item.pending && (
        <p className="muted" role="status">
          Waiting to send
        </p>
      )}

      <p className="price">RM {item.price.toFixed(2)}</p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn" disabled={!canOrder} onClick={() => addToCart(item)}>
          {canOrder ? 'Add to cart' : 'Sold out'}
        </button>
        {user && (
          <button
            type="button"
            className="btn"
            aria-pressed={saved}
            onClick={() => handleToggleFavourite(item)}
            title={saved ? 'Remove from favourites' : 'Save to favourites'}
          >
            {saved ? '♥ Saved' : '♡ Favourite'}
          </button>
        )}
      </div>
    </article>
  )
}

export default memo(MenuItemCard)