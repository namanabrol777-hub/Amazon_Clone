// displays star rating with optional numeric value

function StarRating({ rating, showNumber = false }) {
    // calculate how many of each star type to show
    const full = Math.floor(rating)
    const hasHalf = rating % 1 >= 0.5
    const empty = 5 - full - (hasHalf ? 1 : 0)

    return (
        <div className="star-rating">
            {/* full stars */}
            {[...Array(full)].map((_, i) => (
                <span key={`f${i}`} className="star star-full">★</span>
            ))}

            {/* half star if needed */}
            {hasHalf && <span className="star star-half">★</span>}

            {/* empty stars */}
            {[...Array(empty)].map((_, i) => (
                <span key={`e${i}`} className="star star-empty">★</span>
            ))}

            {showNumber && <span className="rating-number">{rating.toFixed(1)}</span>}
        </div>
    )
}

export default StarRating
