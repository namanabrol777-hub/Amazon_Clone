import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { ShoppingBagIcon, CheckIcon } from '../components/Icons.jsx'
import CartItem from '../components/CartItem.jsx'

function Cart() {
    const { cart, getCartTotal, getCartCount, clearCart } = useCart()

    const subtotal = getCartTotal()
    const numItems = getCartCount()

    // empty cart view
    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <div className="cart-empty-content">
                    <div className="cart-empty-icon">
                        <ShoppingBagIcon size={64} />
                    </div>
                    <h2>Your Amazon Cart is empty</h2>
                    <p>Shop today's deals</p>
                    <Link to="/" className="btn btn-primary btn-lg">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        )
    }

    // helper for pluralizing "item"
    const itemText = numItems === 1 ? 'item' : 'items'

    return (
        <div className="cart-page">
            <div className="cart-main">
                <div className="cart-header">
                    <h1>Shopping Cart</h1>
                    <button className="deselect-btn" onClick={clearCart}>
                        Clear Cart
                    </button>
                </div>
                <p className="price-label">Price</p>

                <div className="cart-items">
                    {cart.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </div>

                <div className="cart-subtotal">
                    Subtotal ({numItems} {itemText}):
                    <span className="subtotal-amount"> ${subtotal.toFixed(2)}</span>
                </div>
            </div>

            <div className="cart-sidebar">
                <div className="checkout-card">
                    <p className="free-shipping text-success">
                        <CheckIcon size={16} /> Your order qualifies for FREE Shipping
                    </p>
                    <p className="subtotal-info">
                        Subtotal ({numItems} {itemText}):
                        <span className="font-bold"> ${subtotal.toFixed(2)}</span>
                    </p>
                    <label className="gift-option">
                        <input type="checkbox" />
                        <span>This order contains a gift</span>
                    </label>
                    <Link to="/checkout" className="btn btn-primary btn-full btn-lg">
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Cart
