// Feature: Opening Hours and Sold Out  · 2416464
import { useEffect, useState } from 'react'

export function useOpeningHoursMeta() {
    const [meta, setMeta] = useState()
    useEffect(() => {
        let active = true
        fetch('/data/opening-soldout.json')
            .then((res) => (res.ok ? res.json() : Promise.reject(newError(`HTTP ${res.status}`))))
            .then((data) => {if (active && data) setMeta(data)})
            .catch(() => {})
        return () => { active = false }
    }, [])
    return meta
}