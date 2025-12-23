import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import StarRating from '../components/StarRating.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

function ProductDetail() {
    const { id } = useParams()
    const { addToCart } = useCart()
    const [qty, setQty] = useState(1)
    const [showAdded, setShowAdded] = useState(false)

    // find the product by id
    const product = products.find(p => p.id === parseInt(id))

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product not found</h2>
                <Link to="/" className="btn btn-primary">Back to Home</Link>
            </div>
        )
    }

    // get related products from same category
    const related = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4)

    function handleAddToCart() {
        addToCart(product, qty)
        setShowAdded(true)
        // hide message after 2 seconds
        setTimeout(() => setShowAdded(false), 2000)
    }

    // calculate discount percentage
    let discountPct = 0
    if (product.originalPrice) {
        discountPct = Math.round((1 - product.price / product.originalPrice) * 100)
    }

    return (
        <div className="product-detail">
            {/* breadcrumb navigation */}
            <nav className="breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to={`/?category=${product.category}`}>{product.category}</Link>
                <span>/</span>
                <span>{product.title}</span>
            </nav>

            <div className="product-main">
                {/* product image */}
                <div className="product-gallery">
                    <div className="product-image-main">
                        <img src={product.image} alt={product.title} />
                    </div>
                </div>

                {/* product info */}
                <div className="product-info">
                    <h1 className="product-title">{product.title}</h1>

                    <div className="product-rating-row">
                        <StarRating rating={product.rating} showNumber />
                        <span className="rating-count">
                            {product.reviewCount.toLocaleString()} ratings
                        </span>
                    </div>

                    {product.isBestseller && (
                        <span className="badge badge-bestseller">Best Seller in {product.category}</span>
                    )}

                    <div className="divider"></div>

                    <div className="product-pricing">
                        {discountPct > 0 && (
                            <span className="discount-badge">-{discountPct}%</span>
                        )}
                        <span className="product-price">
                            <span className="price-symbol">$</span>
                            <span className="price-amount">{product.price.toFixed(2)}</span>
                        </span>
                        {product.originalPrice && (
                            <span className="price-original">
                                List Price: <s>${product.originalPrice.toFixed(2)}</s>
                            </span>
                        )}
                    </div>

                    {product.isPrime && (
                        <div className="prime-info">
                            <span className="prime-badge">prime</span>
                            <span>FREE delivery <strong>Tomorrow</strong></span>
                        </div>
                    )}

                    <div className="divider"></div>

                    <div className="product-description">
                        <h3>About this item</h3>
                        <p>{product.description}</p>
                    </div>
                </div>

                {/* buy box on the right */}
                <div className="product-actions">
                    <div className="actions-card">
                        <div className="product-price-side">
                            <span className="price-symbol">$</span>
                            <span className="price-amount">{product.price.toFixed(2)}</span>
                        </div>

                        {product.isPrime && (
                            <div className="prime-delivery-info">
                                <span className="prime-badge">prime</span>
                                <p>FREE delivery <strong>Tomorrow</strong></p>
                                <p className="delivery-date">Order within 12 hrs 30 mins</p>
                            </div>
                        )}

                        <p className="stock-status text-success">In Stock</p>

                        <div className="quantity-row">
                            <label>Qty:</label>
                            <select
                                value={qty}
                                onChange={e => setQty(parseInt(e.target.value))}
                                className="form-input quantity-select"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            className="btn btn-primary btn-full btn-lg"
                            onClick={handleAddToCart}
                        >
                            Add to Cart
                        </button>

                        <button className="btn btn-accent btn-full">
                            Buy Now
                        </button>

                        {showAdded && (
                            <div className="alert alert-success">✓ Added to Cart</div>
                        )}

                        <div className="secure-transaction">
                            <span>🔒</span> Secure transaction
                        </div>

                        <div className="seller-info">
                            <p><span>Ships from</span> Amazon.clone</p>
                            <p><span>Sold by</span> Amazon.clone</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* related products section */}
            {related.length > 0 && (
                <section className="related-products">
                    <h2 className="section-title">Related Products</h2>
                    <div className="related-grid">
                        {related.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

export default ProductDetail
