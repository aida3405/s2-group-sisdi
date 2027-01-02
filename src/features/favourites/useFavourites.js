// Feature: Favourites management
// Owner: 2416264
import { useEffect, useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import {
  subscribeToFavourites,
  toggleFavourite,
  reorderFavourites,
  removeFavourite,
} from './favourites.js'

export function useFavourites() {
  const { user } = useAuth()
  const [favourites, setFavourites] = useState([])
  const [fromCache, setFromCache] = useState(false)
  const [syncError, setSyncError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user?.uid) {
      setFavourites([])
      setFromCache(false)
      setLoading(false)
      return
    }

    setLoading(true)
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (items, meta = {}) => {
        setFavourites(items)
        setFromCache(Boolean(meta.fromCache))
        setLoading(false)
      },
      (err) => {
        setSyncError(err?.code || err?.message || 'sync-error')
        setLoading(false)
      },
    )

    return unsubscribe
  }, [user?.uid])

  function isFavourite(itemId) {
    return favourites.some((fav) => fav.id === itemId)
  }

  function handleToggleFavourite(item) {
    if (!user?.uid || !item?.id) return
    setSyncError('')
    toggleFavourite(user.uid, item, favourites).catch((err) => {
      setSyncError(err?.code || err?.message || 'toggle-failed')
    })
  }

  function moveFavourite(index, direction) {
    if (!user?.uid) return
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= favourites.length) return

    const updated = [...favourites]
    const [moved] = updated.splice(index, 1)
    updated.splice(targetIndex, 0, moved)
    setFavourites(updated)
    setSyncError('')
    reorderFavourites(user.uid, updated).catch((err) => {
      setSyncError(err?.code || err?.message || 'reorder-failed')
    })
  }

  function removeFavouriteItem(itemId) {
    if (!user?.uid || !itemId) return
    setSyncError('')
    removeFavourite(user.uid, itemId).catch((err) => {
      setSyncError(err?.code || err?.message || 'remove-failed')
    })
  }

  return {
    favourites,
    fromCache,
    syncError,
    loading,
    isFavourite,
    handleToggleFavourite,
    moveFavourite,
    removeFavouriteItem,
  }
}