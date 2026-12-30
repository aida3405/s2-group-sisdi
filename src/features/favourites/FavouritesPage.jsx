// Feature: Favourites management
// Owner: 2416264

import { Link } from 'react-router'
import { useFavourites } from './useFavourites.js'
import { useCart } from '../../hooks/useCart.js'

function FavouritesPage() {
  const { favourites, loading, moveFavourite, removeFavouriteItem } = useFavourites()
  const { addToCart } = useCart()

  function handleReorderToCart(fav) {
    addToCart({
      id: fav.itemId || fav.id,
      vendorId: fav.vendorId,
      name: fav.name,
      price: Number(fav.price ?? 0),
      category: fav.category ?? '',
      available: true,
    })
  }

  return (
    <section>
      <h2>My Favourites</h2>
      <p className="muted">
        Arrange your go-to items in order and re-add them to your cart in one click.
      </p>

      {loading ? (
        <p className="muted">Loading favourites...</p>
      ) : favourites.length === 0 ? (
        <div className="card" style={{ marginTop: '1rem' }}>
          <p className="muted">You haven't saved any favourite items yet.</p>
          <Link to="/" className="btn" style={{ display: 'inline-block', marginTop: '0.5rem' }}>
            Browse vendors
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem' }}>
          {favourites.map((fav, index) => (
            <article
              key={fav.id}
              className="card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <p className="tag">{fav.category || 'Favourite'}</p>
                <h3 style={{ margin: '0.25rem 0' }}>
                  #{index + 1} {fav.name}
                </h3>
                <p className="price">RM {Number(fav.price ?? 0).toFixed(2)}</p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn"
                  disabled={index === 0}
                  onClick={() => moveFavourite(index, -1)}
                  title="Move up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={index === favourites.length - 1}
                  onClick={() => moveFavourite(index, 1)}
                  title="Move down"
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => handleReorderToCart(fav)}
                >
                  Reorder (+ Cart)
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => removeFavouriteItem(fav.id)}
                  title="Remove from favourites"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default FavouritesPage
