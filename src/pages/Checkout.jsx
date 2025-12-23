import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { LockIcon, CheckIcon, CreditCardIcon } from '../components/Icons.jsx'

function Checkout() {
    const { cart, getCartTotal, getCartCount, clearCart } = useCart()
    const { isAuthenticated, user } = useAuth()
    const navigate = useNavigate()

    // shipping form data
    const [form, setForm] = useState({
        fullName: user?.name || '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States',
        phone: ''
    })

    const [orderDone, setOrderDone] = useState(false)
    const [errors, setErrors] = useState({})

    // calculate totals
    const subtotal = getCartTotal()
    const shipping = subtotal > 50 ? 0 : 5.99  // free shipping over $50
    const taxRate = 0.08
    const tax = subtotal * taxRate
    const total = subtotal + shipping + tax

    function handleInputChange(e) {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        // clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    function validateForm() {
        const errs = {}
        if (!form.fullName.trim()) errs.fullName = 'Full name is required'
        if (!form.addressLine1.trim()) errs.addressLine1 = 'Address is required'
        if (!form.city.trim()) errs.city = 'City is required'
        if (!form.state.trim()) errs.state = 'State is required'
        if (!form.zipCode.trim()) errs.zipCode = 'ZIP code is required'
        if (!form.phone.trim()) errs.phone = 'Phone number is required'
        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (!validateForm()) return

        // pretend to place order
        setOrderDone(true)
        clearCart()
    }

    // not logged in
    if (!isAuthenticated) {
        return (
            <div className="checkout-auth-required">
                <h2>Please sign in to checkout</h2>
                <p>You need to be signed in to complete your purchase.</p>
                <Link to="/login" className="btn btn-primary btn-lg">Sign In</Link>
            </div>
        )
    }

    // empty cart
    if (cart.length === 0 && !orderDone) {
        return (
            <div className="checkout-empty">
                <h2>Your cart is empty</h2>
                <p>Add items to your cart before checking out.</p>
                <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
            </div>
        )
    }

    // order confirmation
    if (orderDone) {
        const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()
        return (
            <div className="order-confirmation">
                <div className="confirmation-card">
                    <div className="confirmation-icon">
                        <CheckIcon size={40} />
                    </div>
                    <h1>Thank you for your order!</h1>
                    <p className="confirmation-message">
                        Your order has been placed successfully. We'll send you an email
                        confirmation with tracking information.
                    </p>
                    <div className="order-number">Order #: {orderId}</div>
                    <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="checkout-page">
            <h1 className="checkout-title">Checkout</h1>

            <div className="checkout-content">
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <section className="form-section">
                        <h2>1. Shipping Address</h2>

                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                className={`form-input ${errors.fullName ? 'error' : ''}`}
                                value={form.fullName}
                                onChange={handleInputChange}
                                placeholder="John Doe"
                            />
                            {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Address Line 1</label>
                            <input
                                type="text"
                                name="addressLine1"
                                className={`form-input ${errors.addressLine1 ? 'error' : ''}`}
                                value={form.addressLine1}
                                onChange={handleInputChange}
                                placeholder="Street address or P.O. Box"
                            />
                            {errors.addressLine1 && <span className="error-message">{errors.addressLine1}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Address Line 2 (Optional)</label>
                            <input
                                type="text"
                                name="addressLine2"
                                className="form-input"
                                value={form.addressLine2}
                                onChange={handleInputChange}
                                placeholder="Apt, suite, unit, building, floor, etc."
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    className={`form-input ${errors.city ? 'error' : ''}`}
                                    value={form.city}
                                    onChange={handleInputChange}
                                />
                                {errors.city && <span className="error-message">{errors.city}</span>}
                            </div>

                            <div className="form-group">
                                <label className="form-label">State</label>
                                <input
                                    type="text"
                                    name="state"
                                    className={`form-input ${errors.state ? 'error' : ''}`}
                                    value={form.state}
                                    onChange={handleInputChange}
                                />
                                {errors.state && <span className="error-message">{errors.state}</span>}
                            </div>

                            <div className="form-group">
                                <label className="form-label">ZIP Code</label>
                                <input
                                    type="text"
                                    name="zipCode"
                                    className={`form-input ${errors.zipCode ? 'error' : ''}`}
                                    value={form.zipCode}
                                    onChange={handleInputChange}
                                />
                                {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Country</label>
                                <select
                                    name="country"
                                    className="form-input form-select"
                                    value={form.country}
                                    onChange={handleInputChange}
                                >
                                    <option>United States</option>
                                    <option>Canada</option>
                                    <option>United Kingdom</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className={`form-input ${errors.phone ? 'error' : ''}`}
                                    value={form.phone}
                                    onChange={handleInputChange}
                                    placeholder="(555) 123-4567"
                                />
                                {errors.phone && <span className="error-message">{errors.phone}</span>}
                            </div>
                        </div>
                    </section>

                    <section className="form-section">
                        <h2>2. Payment Method</h2>
                        <div className="payment-options">
                            <label className="payment-option selected">
                                <input type="radio" name="payment" defaultChecked />
                                <span className="payment-icon">
                                    <CreditCardIcon size={24} />
                                </span>
                                <span>Credit or Debit Card</span>
                            </label>
                            <p className="payment-note">
                                This is a demo. No actual payment will be processed.
                            </p>
                        </div>
                    </section>

                    <button type="submit" className="btn btn-primary btn-full btn-lg">
                        Place your order
                    </button>
                </form>

                <div className="order-summary">
                    <div className="summary-card">
                        <button type="submit" form="checkout-form" className="btn btn-primary btn-full btn-lg">
                            Place your order
                        </button>
                        <p className="terms-note">
                            By placing your order, you agree to Amazon Clone's privacy notice and conditions of use.
                        </p>

                        <div className="divider"></div>

                        <h3>Order Summary</h3>

                        <div className="summary-line">
                            <span>Items ({getCartCount()}):</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-line">
                            <span>Shipping & handling:</span>
                            <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="summary-line">
                            <span>Estimated tax:</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>

                        <div className="divider"></div>

                        <div className="summary-total">
                            <span>Order total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="cart-preview">
                        <h4>Items in Cart</h4>
                        {cart.map(item => (
                            <div key={item.id} className="preview-item">
                                <img src={item.image} alt={item.title} />
                                <div>
                                    <p className="preview-title">{item.title}</p>
                                    <p className="preview-qty">Qty: {item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout
