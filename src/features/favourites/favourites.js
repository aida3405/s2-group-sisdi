// Feature: Favourites management
// Owner: 2416264
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../../firebase.js'

function favouritesCol(uid) {
  return collection(db, 'users', uid, 'favourites')
}

function favouriteDoc(uid, itemId) {
  return doc(db, 'users', uid, 'favourites', itemId)
}

export function subscribeToFavourites(uid, onData, onError) {
  if (!uid) {
    onData([], { fromCache: false })
    return () => {}
  }

  return onSnapshot(
    favouritesCol(uid),
    { includeMetadataChanges: true },
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        }))
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      onData(items, { fromCache: snapshot.metadata.fromCache })
    },
    onError,
  )
}

export async function toggleFavourite(uid, item, currentFavourites = []) {
  if (!uid || !item?.id) return

  const existing = currentFavourites.find((fav) => fav.id === item.id)
  if (existing) {
    await deleteDoc(favouriteDoc(uid, item.id))
    return false
  }

  const maxPosition = currentFavourites.reduce(
    (max, fav) => Math.max(max, fav.position ?? -1),
    -1,
  )

  await setDoc(favouriteDoc(uid, item.id), {
    itemId: item.id,
    vendorId: item.vendorId ?? null,
    name: item.name ?? 'Menu item',
    price: Number(item.price ?? 0),
    category: item.category ?? '',
    position: maxPosition + 1,
    createdAt: serverTimestamp(),
  })
  return true
}

export async function reorderFavourites(uid, orderedItems) {
  if (!uid || !Array.isArray(orderedItems) || orderedItems.length === 0) return

  const batch = writeBatch(db)
  orderedItems.forEach((item, index) => {
    batch.update(favouriteDoc(uid, item.id), { position: index })
  })
  await batch.commit()
}

export async function removeFavourite(uid, itemId) {
  if (!uid || !itemId) return
  await deleteDoc(favouriteDoc(uid, itemId))
}