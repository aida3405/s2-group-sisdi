import { describe, it, expect, vi, beforeEach} from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useFavourites } from '../features/favourites/useFavourites.js'

vi.mock('../hooks/useCart.js', () => ({ useCart: vi.fn() }))
vi.mock('../hooks/useAuth.js', () => ({ useAuth: vi.fn() }))
vi.mock('../features/favourites/useFavourites.js', () => ({ useFavourites: vi.fn() }))

const item = {
    id: 'x1', name: 'Nasi Lemak Ayam', description: 'Coconut rice', price: 7.5, category: 'Rice', available: true
}

describe('MenuItemCard', () => {
    const addToCart = vi.fn()

    beforeEach(() => {
        vi.clearAllMocks()
        useCart.mockReturnValue({ addToCart })
        useAuth.mockReturnValue({ user: null })
        useFavourites.mockReturnValue({
            isFavourite: () => false,
            handleToggleFavourite: vi.fn()
        })
    })

    it('shows the name and the price with two decimals', () => {
        render(<MenuItemCard item={item} />)
        expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
        expect(screen.getByText('RM 7.50')).toBeInTheDocument()
    })

    it('calls addToCart with the item when Add to cart is clicked', async () => {
        render(<MenuItemCard item={item} />)
        await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
        expect(addToCart).toHaveBeenCalledWith(item)
    })

    it('disables the button when the item is sold out', () => {
        render(<MenuItemCard item={{ ...item, available: false }} />)
        expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
    })
})