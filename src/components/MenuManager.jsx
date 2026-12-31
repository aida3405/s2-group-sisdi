import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMenu, addMenuItem, setItemAvailable, deleteMenuItem } from '../services/vendors.js'
/*2419134-Opening Hours and Sold Out*/
import { useOpeningHours } from '../features/opening-soldout/useOpeningHours.js'
import { useOpeningHoursMeta } from '../features/opening-soldout/useOpeningHoursMeta.js'
import AllergenHalalForm from '../features/allergen-halal/AllergenHalalForm.jsx'
import AllergenHalalEditor from '../features/allergen-halal/AllergenHalalEditor.jsx'
import AllergenHalalVendorInfo from '../features/allergen-halal/AllergenHalalVendorInfo.jsx'

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '' }

function MenuManager({ vendorId }) {
    const { data: menu, fromCache, pendingIds } = useSubscription(subscribeToMenu, [vendorId], []) //3 to pass as argument to subscribeToMenu in vendors.js
    /*2419134-Opening Hours and Sold Out*/
    const { toggleItemSoldOut } = useOpeningHours(vendorId)
    const meta = useOpeningHoursMeta()
    const [values, setValues] = useState(EMPTY)
    const [error, setError] = useState('')
    const [allergenHalalFormKey, setAllergenHalalFormKey] = useState(0);
    const [allergenHalalInfo, setAllergenHalalInfo] = useState({halal: null, allergens: [] });
    const handleChange = (e) =>
        setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    const [editingItem, setEditingItem] = useState(null);

    async function handleAdd(e) {
        e.preventDefault()
        const price = Number(values.price)
        if (!values.name.trim() || !(price > 0))
            return setError('Name and a price above 0 are required.')
        setError('')
        try { await addMenuItem(vendorId, { ...values, name: values.name.trim(), price, ...allergenHalalInfo, }); setValues(EMPTY);
        setAllergenHalalInfo({ halal: null, allergens: [] });
        setAllergenHalalFormKey((prev) => prev + 1);
        } 
        catch(err) { setError(err.message) }
    }

    return (
        <div className="dash-grid">
        {editingItem && (
            <div className="modal-overlay">
            <div className="modal-content">
                <AllergenHalalEditor
                vendorId={vendorId}
                item={editingItem}
                onClose={() => setEditingItem(null)}
                />
            </div>
            </div>
        )}
            <ul className="card cart-list">
                {fromCache && <li className="cache-note">Saved copy from your last visit.</li>}
                {menu.map((item) => {
                    /*2419134-Opening Hours and Sold Out*/
                    const isSoldOut = Boolean(item.soldOut) || item.available === false
                    const isAvailable = !isSoldOut
                    const isPending = Boolean(item.pending) || pendingIds.has(item.id) 

                    return (
                    <li key={item.id} className="cart-line">
                        <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
                        {/*2419134-Opening Hours and Sold Out*/}
                        {isPending && <small className="pending-note">Waiting to send</small>}
                        <label>
                            <input type="checkbox" checked={isAvailable} onChange={ (e) =>
                                toggleItemSoldOut(item.id, !e.target.checked)} />
                                {meta.labels.available}
                        </label>
                        <label>
                            <input type="checkbox" checked={isSoldOut} onChange={ (e) =>
                                toggleItemSoldOut(item.id, e.target.checked)} />
                                {meta.labels.soldOut}
                        </label>
                        <button type="button" className="link danger" onClick={() =>
                            deleteMenuItem(vendorId, item.id)}>Delete</button>
                     
                        {/* 2414362 Halal and allergen section */}
                        <AllergenHalalVendorInfo
                            vendorId={vendorId}
                            item={item}
                            onEdit={setEditingItem}
                        />
                    </li>
                    )
                })}
            </ul>
            <form className="card form" onSubmit={handleAdd}>
                <h3>Add an item</h3>
                {['name', 'description', 'price', 'category', 'photoUrl'].map((f) => (
                    <input key={f} name={f} placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
                        type={f === 'price' ? 'number' : 'text'} value={values[f]}
                        onChange={handleChange} />
                ))}
        
                {/* Feature: 2414362 Allergen and Halal Information */}
                <AllergenHalalForm
                    key={allergenHalalFormKey}
                    onChange={setAllergenHalalInfo}
                />
                {error && <p className="field-error" role="alert">{error}</p>}
                <button type="submit" className="btn">Add item</button>
            </form>
        </div>
    )
}

export default MenuManager