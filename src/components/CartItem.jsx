import { useCart } from '../context/CartContext.jsx'

// single item in the shopping cart
function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart()

    function decreaseQty() {
        updateQuantity(item.id, item.quantity - 1)
    }

    function increaseQty() {
        updateQuantity(item.id, item.quantity + 1)
    }

    function deleteItem() {
        removeFromCart(item.id)
    }

    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
            </div>

            <div className="cart-item-details">
                <h3 className="cart-item-title">{item.title}</h3>
                <p className="cart-item-stock text-success">In Stock</p>

                {item.isPrime && (
                    <span className="prime-badge">prime</span>
                )}

                <div className="cart-item-actions">
                    <div className="quantity-selector">
                        <button
                            className="quantity-btn"
                            onClick={decreaseQty}
                            disabled={item.quantity <= 1}
                        >
                            −
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button className="quantity-btn" onClick={increaseQty}>
                            +
                        </button>
                    </div>

                    <span className="action-divider">|</span>

                    <button className="cart-item-remove" onClick={deleteItem}>
                        Delete
                    </button>

                    <span className="action-divider">|</span>

                    <button className="cart-item-save">
                        Save for later
                    </button>
                </div>
            </div>

            <div className="cart-item-price">
                <span className="price-symbol">$</span>
                <span className="price-amount">{item.price.toFixed(2)}</span>
            </div>
        </div>
    )
}

export default CartItem
