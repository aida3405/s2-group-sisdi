// Feature: Opening hours and soldout
// Owner: 2419134

import { useEffect, useState } from 'react'
import { doc, onSnapshot, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'

function format12Label(time24) {
    if (!time24 || typeof time24 !== 'string') return ''
    const [hStr, mStr] = time24.split(':')
    const hour24 = Number(hStr)
    const minute = mStr ?? '00'
    if (Number.isNaN(hour24)) return time24

    const period = hour24 >= 12 ? 'pm' : 'am'
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
    return `${hour12}:${minute} ${period}`
}

function normalizeOpenHoursString(nextHours) {
    if (typeof nextHours === 'string') return nextHours.trim()
    if (!nextHours || typeof nextHours !== 'object') return 'Hours not set'
    if (nextHours.isClosed) return 'Closed today'

    const openLabel = format12Label(nextHours.open || '08:00')
    const closeLabel = format12Label(nextHours.close || '22:00')
    return `${openLabel} - ${closeLabel}`
}

function parseRangeTo24h(openHours) {
    if (!openHours || typeof openHours !== 'string') return null
    if (openHours.trim().toLowerCase().includes('closed')) {
        return { isClosed: true }
    }

    const match = openHours.match(
        /^(\d{1,2}:\d{2}\s*(?:am|pm))\s*-\s*(\d{1,2}:\d{2}\s*(?:am|pm))$/i
    )
    if (!match) return null

    const to24 = (time) => {
        const [clock, period] = time.toLowerCase().split(/\s+/)
        let [hour, minute] = clock.split(':').map(Number)
        if (period === 'pm' && hour !== 12) hour += 12
        if (period === 'am' && hour === 12) hour = 0
        return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
    }

    return {
        open: to24(match[1]),
        close: to24(match[2]),
        isClosed: false,
    }
}

// checks whether vendor is currently open based on its 'openHours'
// open: '08:00' | close: '22:00' | isClosed: false
export function isVendorOpenNow(openHours, now = new Date(), isOpenFlag = true) {
    if (isOpenFlag === false) return false
    if (!openHours) return true
    if (typeof openHours === 'string' && openHours.trim().toLowerCase().includes('closed')) {
        return false
    }

    const range = typeof openHours === 'string' ? parseRangeTo24h(openHours) : openHours
    if (!range) return true
    if (range.isClosed) return false
    if (!range.open || !range.close) return true

    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const current = `${hh}:${mm}`

    //normal opening hours
    if (range.open < range.close) {
        return current >= range.open && current < range.close
    }
    //supports shop close after midnight
    return current >= range.open || current < range.close
}

export function formatOpeningHours(openHours, isOpenFlag = true) {
    if (isOpenFlag === false) return 'Closed today'
    if (!openHours) return 'Hours not set'
    if (typeof openHours === 'string') return openHours
    if (openHours.isClosed) return 'Closed today'
    if (!openHours.open || !openHours.close) return 'Hours not set'
    return `${openHours.open} - ${openHours.close}`
}

// subscribe to live opening hours for vendor and provides vendor update actions
export function useOpeningHours(vendorId) {
    const [openHours, setOpenHours] = useState(null)
    const [isOpenFlag, setIsOpenFlag] = useState(true)
    const [now, setNow] = useState(new Date())
    const [loading, setLoading] = useState(Boolean(vendorId))
    const [fromCache, setFromCache] = useState(false)
    const [pending, setPending] = useState(false)
    const [error, setError] = useState('')

    //update current time every second
    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date())
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    //get opening hours from firebase
    useEffect(() => {
        if (!vendorId) {
            setLoading(false)
            return undefined
        }

        const shopRef = doc(db, 'vendors', vendorId)
        const unsubscribe = onSnapshot(
            shopRef, 
            { includeMetadataChanges: true },
            (snap) => {
                setFromCache(snap.metadata.fromCache)
                setPending(snap.metadata.hasPendingWrites)
                if (snap.exists()) {
                    const data = snap.data()
                    setOpenHours(data.openHours ?? null)
                    setIsOpenFlag(typeof data.isOpen === 'boolean' ? data.isOpen : true)
                }
                setLoading(false)
            },
            (err) => {
                setError(err.code || err.message)
                setLoading(false)
            }
        )
        return() => unsubscribe()
    }, [vendorId])

    //calculates status using latest time
    const isOpen = isVendorOpenNow(openHours, now, isOpenFlag)

    //saves updated opening hours
    function saveOpeningHours(nextHours) {
        if (!vendorId) return
        setError('')
        const shopRef = doc(db, 'vendors', vendorId)
        const formatted = normalizeOpenHoursString(nextHours)
        const updates = { openHours: formatted }

        if (typeof nextHours === 'object' && typeof nextHours.isClosed === 'boolean') {
            updates.isOpen = ! nextHours.isClosed
        }

        updateDoc(shopRef, updates).catch((err) => {
            setError(err.code || err.message)
        })
    }

    //updates sold-out status
    function toggleItemSoldOut(itemId, nextSoldout) {
        if (!vendorId || !itemId) return
        setError('')
        const itemRef = doc(db, 'vendors', vendorId, 'menu', itemId)
        const soldOut = Boolean(nextSoldout)
        updateDoc(itemRef, {
            soldOut,
            available: !soldOut,
        }).catch((err) => {
            setError(err.code || err.message)
        })
    }

    return {
        openHours, isOpen, isOpenFlag, now, formattedHours: formatOpeningHours(openHours, isOpenFlag),
        loading, fromCache, pending, error, saveOpeningHours, toggleItemSoldOut
    }
}