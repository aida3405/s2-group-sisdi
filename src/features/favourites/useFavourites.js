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
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user?.uid) {
      setFavourites([])
      setLoading(false)
      return
    }

    setLoading(true)
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (items) => {
        setFavourites(items)
        setLoading(false)
      },
      () => {
        setLoading(false)
      },
    )

    return unsubscribe
  }, [user?.uid])

  function isFavourite(itemId) {
    return favourites.some((fav) => fav.id === itemId)
  }

  async function handleToggleFavourite(item) {
    if (!user?.uid || !item?.id) return
    await toggleFavourite(user.uid, item, favourites)
  }

  async function moveFavourite(index, direction) {
    if (!user?.uid) return
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= favourites.length) return

    const updated = [...favourites]
    const [moved] = updated.splice(index, 1)
    updated.splice(targetIndex, 0, moved)
    setFavourites(updated)
    await reorderFavourites(user.uid, updated)
  }

  async function removeFavouriteItem(itemId) {
    if (!user?.uid || !itemId) return
    await removeFavourite(user.uid, itemId)
  }

  return {
    favourites,
    loading,
    isFavourite,
    handleToggleFavourite,
    moveFavourite,
    removeFavouriteItem,
  }
}