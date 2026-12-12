// Feature: Opening hours and sold out
// Owner: 2419134

import { formatOpeningHours, isVendorOpenNow, useOpeningHours } from './useOpeningHours.js'

function OpeningHoursBadge({ vendorId, openHours, fallbackOpenHours, fallbackIsOpen = true, showStatus = true, showHours = true }) {
    const live = useOpeningHours(vendorId)
    const effectiveHours = vendorId ? (live.openHours ?? fallbackOpenHours ?? openHours) : (openHours ?? fallbackOpenHours)
    const effectiveIsOpenFlag = vendorId ? live.isOpenFlag : Boolean(fallbackIsOpen)
    const open = vendorId ? live.isOpen : isVendorOpenNow(effectiveHours, live.now, effectiveIsOpenFlag)
    const label = formatOpeningHours(effectiveHours, effectiveIsOpenFlag)

    return(
        <span className="tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', margin: 0,
            backgroundColor: open ? '#dcfce7' : '#fee2e2', color: open ? '#166534' : '#991b1b', fontWeight: 600,
        }}>
            {showStatus && <span>{open ? 'Open now' : 'Closed'}</span>}
            {showHours && <span>{showStatus ? `(${label})` : label}</span>}
        </span>
    )
}

export default OpeningHoursBadge