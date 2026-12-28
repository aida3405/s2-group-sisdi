import { useEffect, useState } from 'react'

// 1hook for any "subscribeTo.." service function. deps= arguments it needs
export function useSubscription(subscribe, deps, initial = null) {
    const [data, setData] = useState(initial)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Feature: Opening Hours and Sold Out  · 2419134
    const [fromCache, setFromCache] = useState(false)
    const [pendingIds, setPendingIds] = useState(() => new Set())

    useEffect(() => {
        if (deps.some((d) => d == null)) return //wait until e.g. user.uid exists
        setLoading(true)
        const unsubscribe = subscribe(
            ...deps,
            (value, meta) => { 
                setData(value)
                if (meta) {
                    setFromCache(Boolean(meta.fromCache))
                    if (Array.isArray(value)) {
                        setPendingIds(new Set(value.filter((d) => d?.pending).map((d) => d.id)))
                    }
                } 
                setLoading(false) 
            },
            (err) => { setError(err.message); setLoading(false) },
        )
        return unsubscribe
    }, deps)

    return { data, loading, error, fromCache, pendingIds }
}