// filter sidebar component - shows category, rating, and price filters

function FilterSidebar({ filters, onFilterChange }) {
    // price ranges for filter
    const priceRanges = [
        { label: 'Under $25', min: 0, max: 25 },
        { label: '$25 to $50', min: 25, max: 50 },
        { label: '$50 to $100', min: 50, max: 100 },
        { label: '$100 to $200', min: 100, max: 200 },
        { label: '$200 & Above', min: 200, max: Infinity }
    ]

    const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen']
    const ratingOptions = [4, 3, 2, 1]

    function handleCategoryChange(category, isChecked) {
        let newCategories
        if (isChecked) {
            newCategories = [...(filters.categories || []), category]
        } else {
            newCategories = (filters.categories || []).filter(c => c !== category)
        }
        onFilterChange({ ...filters, categories: newCategories })
    }

    function handleRatingChange(rating) {
        onFilterChange({ ...filters, minRating: rating })
    }

    function handlePriceChange(min, max) {
        onFilterChange({ ...filters, priceMin: min, priceMax: max })
    }

    function clearAllFilters() {
        onFilterChange({
            categories: [],
            minRating: null,
            priceMin: null,
            priceMax: null
        })
    }

    // check if any filters are active
    const hasFilters = filters.categories?.length || filters.minRating || filters.priceMin

    return (
        <aside className="filter-sidebar">
            {/* category filter */}
            <div className="filter-section">
                <h3 className="filter-title">Department</h3>
                <ul className="filter-list">
                    {categories.map(cat => (
                        <li key={cat}>
                            <label className="filter-option">
                                <input
                                    type="checkbox"
                                    checked={filters.categories?.includes(cat) || false}
                                    onChange={e => handleCategoryChange(cat, e.target.checked)}
                                />
                                <span>{cat}</span>
                            </label>
                        </li>
                    ))}
                </ul>
            </div>

            {/* rating filter */}
            <div className="filter-section">
                <h3 className="filter-title">Customer Reviews</h3>
                <ul className="filter-list">
                    {ratingOptions.map(rating => (
                        <li key={rating}>
                            <label className="filter-option rating-filter">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={filters.minRating === rating}
                                    onChange={() => handleRatingChange(rating)}
                                />
                                <span className="rating-stars">
                                    {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                                </span>
                                <span className="rating-label">& Up</span>
                            </label>
                        </li>
                    ))}
                    <li>
                        <label className="filter-option">
                            <input
                                type="radio"
                                name="rating"
                                checked={!filters.minRating}
                                onChange={() => handleRatingChange(null)}
                            />
                            <span>All Ratings</span>
                        </label>
                    </li>
                </ul>
            </div>

            {/* price filter */}
            <div className="filter-section">
                <h3 className="filter-title">Price</h3>
                <ul className="filter-list">
                    {priceRanges.map(range => (
                        <li key={range.label}>
                            <label className="filter-option">
                                <input
                                    type="radio"
                                    name="price"
                                    checked={filters.priceMin === range.min && filters.priceMax === range.max}
                                    onChange={() => handlePriceChange(range.min, range.max)}
                                />
                                <span>{range.label}</span>
                            </label>
                        </li>
                    ))}
                    <li>
                        <label className="filter-option">
                            <input
                                type="radio"
                                name="price"
                                checked={!filters.priceMin && !filters.priceMax}
                                onChange={() => handlePriceChange(null, null)}
                            />
                            <span>Any Price</span>
                        </label>
                    </li>
                </ul>
            </div>

            {/* clear filters button */}
            {hasFilters && (
                <button
                    className="btn btn-secondary btn-clear-filters"
                    onClick={clearAllFilters}
                >
                    Clear All Filters
                </button>
            )}
        </aside>
    )
}

export default FilterSidebar
