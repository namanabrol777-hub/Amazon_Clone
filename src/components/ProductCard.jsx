import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import StarRating from './StarRating.jsx'

function ProductCard({ product }) {
    const { addToCart } = useCart()

    // prevent link navigation when clicking add to cart
    function handleAddClick(e) {
        e.preventDefault()
        e.stopPropagation()
        addToCart(product)
    }

    // split price into dollars and cents for display
    const dollars = Math.floor(product.price)
    const cents = ((product.price % 1) * 100).toFixed(0).padStart(2, '0')

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            {product.isBestseller && (
                <span className="badge badge-bestseller">Best Seller</span>
            )}

            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                    loading="lazy"
                />
            </div>

            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>

                <div className="product-rating">
                    <StarRating rating={product.rating} />
                    <span className="rating-count">({product.reviewCount.toLocaleString()})</span>
                </div>

                <div className="product-price">
                    <span className="price-symbol">$</span>
                    <span className="price-whole">{dollars}</span>
                    <span className="price-decimal">{cents}</span>
                    {product.originalPrice && (
                        <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                    )}
                </div>

                {product.isPrime && (
                    <div className="product-prime">
                        <span className="prime-badge">prime</span>
                        <span className="prime-delivery">FREE Delivery</span>
                    </div>
                )}

                <button className="btn btn-primary btn-add-cart" onClick={handleAddClick}>
                    Add to Cart
                </button>
            </div>
        </Link>
    )
}

export default ProductCard
