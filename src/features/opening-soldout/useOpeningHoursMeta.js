// Feature: Opening Hours and Sold Out  · 2419134
import { useEffect, useState } from 'react'

const FALLBACK = {
  labels: {
    open: 'Open now',
    closed: 'Closed',
    available: 'Available',
    soldOut: 'Sold out',
  },
  notes: {
    offlineHours: 'Opening hours updates are queued on this device until you reconnect.',
    offlineSoldOut: 'Sold out changes apply locally first and sync when online.',
  },
}

export function useOpeningHoursMeta() {
    const [meta, setMeta] = useState(FALLBACK)
    useEffect(() => {
        let active = true
        fetch('/data/opening-soldout.json')
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
            .then((data) => {if (active && data) setMeta(data)})
            .catch(() => {})
        return () => { active = false }
    }, [])
    return meta
}