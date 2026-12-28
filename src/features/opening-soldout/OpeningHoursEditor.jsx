// Feature: Opening Hours and Sold Out  · 2419134
import { useEffect, useState } from 'react'
import { useOpeningHours } from './useOpeningHours.js'
import OpeningHoursBadge from './OpeningHoursBadge.jsx'

function to24hInput(time12, fallback) {
    if (!time12 || typeof time12 !== 'string') return fallback
    const match = time12.trim().match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i)
    if (!match) return fallback

    let hour = Number(match[1])
    const minute = match[2]
    const period = match[3].toLowerCase()
    if (period === 'pm' && hour !== 12) hour += 12
    if (period === 'am' && hour === 12) hour = 0
    return `${String(hour).padStart(2, '0')}:${minute}`
}

function OpeningHoursEditor({ vendorId }) {
    const { openHours, isOpenFlag, loading, pending, error, saveOpeningHours } = useOpeningHours(vendorId)
    const [open, setOpen] = useState('08:00')
    const [close, setClose] = useState('22:00')
    const [isClosed, setIsClosed] = useState(false)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => {
        setIsClosed(isOpenFlag === false)
        if(typeof openHours === 'string') {
            if (openHours.toLowerCase().includes('closed')) {
                setIsClosed(true)
                return
            }
            const [startPart, endPart] = openHours.split(/\s*-\s*/)
            if(startPart && endPart) {
                setOpen(to24hInput(startPart, '08:00'))
                setClose(to24hInput(endPart, '22:00'))
            }
        } else if (openHours && typeof openHours === 'object') {
            setOpen(openHours.open || '08:00')
            setClose(openHours.close || '22:00')
            setIsClosed(Boolean(openHours.isClosed))
        }
    }, [openHours, isOpenFlag])

    async function handleSubmit(event) {
        event.preventDefault()
        setSaving(true)
        setMessage('')
        try {
            const nextValue = {open, close, isClosed}
            saveOpeningHours(nextValue)
            setMessage('Opening hours saved locally (syncs when online).')
        } catch (err) {
            setMessage(err.message || 'Failed to update opening hours.')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <p className="muted">Loading opening hours...</p>

    return (
        <section className="card form" style={{ marginBottom: '1rem '}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3>Vendor Opening Hours</h3>
                <OpeningHoursBadge openHours={{ open, close, isClosed }} fallbackIsOpen={!isClosed} />
                {pending && <small className="pending-note">Waiting to send</small>}
            </div>

            <form onSubmit={handleSubmit}>
                <label htmlFor="shop-open-time">Opens at</label>
                <input id="shop-open-time" type="time" value={open} disabled={isClosed}
                onChange={(e) => setOpen(e.target.value)} />

                <label htmlFor="shop-close-time">Closes at</label>
                <input id="shop-close-time" type="time" value={close} disabled={isClosed}
                onChange={(e) => setClose(e.target.value)} />

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <input type="checkbox" checked={isClosed} onChange={(e) => setIsClosed(e.target.checked)} />
                    Closed today
                </label>

                <button type="submit" className="btn" disabled={saving} style={{ marginTop: '0.75rem' }}>
                    {saving ? 'Saving...' : 'Save opening hours'}
                </button>

                {message && <p className="muted" style={{ marginTop: '0.5rem' }}>{message}</p>}
                {error && <p className="field-error" role="alert">{error}</p>}
            </form>
        </section>
    )
}

export default OpeningHoursEditor