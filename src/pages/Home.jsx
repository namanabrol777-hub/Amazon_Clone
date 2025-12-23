import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import FilterSidebar from '../components/FilterSidebar.jsx'
import { SearchIcon } from '../components/Icons.jsx'
import { products } from '../data/products.js'
import { useDebounce } from '../hooks/useDebounce.js'

function Home() {
    const [searchParams] = useSearchParams()

    // filter state - stores all the active filters
    const [filters, setFilters] = useState({
        categories: [],
        minRating: null,
        priceMin: null,
        priceMax: null
    })

    const [showMobileFilters, setShowMobileFilters] = useState(false)

    // grab search query from URL params
    const searchQuery = searchParams.get('search') || ''
    const categoryFromUrl = searchParams.get('category')

    // debounce search to avoid filtering on every keystroke
    const debouncedSearch = useDebounce(searchQuery, 300)

    // filter products based on search and filters
    // using useMemo so it doesnt recalc on every render
    const filteredProducts = useMemo(() => {
        let results = products

        // search filter - check title, desc, and category
        if (debouncedSearch) {
            const searchLower = debouncedSearch.toLowerCase()
            results = results.filter(p => {
                return p.title.toLowerCase().includes(searchLower) ||
                    p.description.toLowerCase().includes(searchLower) ||
                    p.category.toLowerCase().includes(searchLower)
            })
        }

        // category from URL (takes priority)
        if (categoryFromUrl) {
            results = results.filter(p => p.category === categoryFromUrl)
        }

        // category filter from sidebar
        if (filters.categories.length > 0) {
            results = results.filter(p => filters.categories.includes(p.category))
        }

        // rating filter
        if (filters.minRating) {
            results = results.filter(p => p.rating >= filters.minRating)
        }

        // price filters
        if (filters.priceMin !== null) {
            results = results.filter(p => p.price >= filters.priceMin)
        }
        if (filters.priceMax !== null && filters.priceMax !== Infinity) {
            results = results.filter(p => p.price <= filters.priceMax)
        }

        return results
    }, [debouncedSearch, categoryFromUrl, filters])

    // figure out what to show in the header
    let headerTitle = 'All Products'
    if (debouncedSearch) {
        headerTitle = `Results for "${debouncedSearch}"`
    } else if (categoryFromUrl) {
        headerTitle = categoryFromUrl
    }

    return (
        <div className="home">
            <div className="home-content">
                <FilterSidebar filters={filters} onFilterChange={setFilters} />

                <div className="products-section">
                    <div className="products-header">
                        <h2 className="section-title">{headerTitle}</h2>
                        <span className="results-count">{filteredProducts.length} results</span>

                        <button
                            className="mobile-filter-btn btn btn-secondary"
                            onClick={() => setShowMobileFilters(true)}
                        >
                            Filters
                        </button>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredProducts.map(prod => (
                                <ProductCard key={prod.id} product={prod} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <SearchIcon size={64} />
                            </div>
                            <h3 className="empty-state-title">No products found</h3>
                            <p className="empty-state-text">Try adjusting your search or filter criteria</p>
                        </div>
                    )}
                </div>
            </div>

            {/* mobile filters modal */}
            {showMobileFilters && (
                <>
                    <div className="mobile-filters-overlay" onClick={() => setShowMobileFilters(false)}></div>
                    <div className="mobile-filters-modal">
                        <div className="mobile-filters-header">
                            <h3>Filters</h3>
                            <button onClick={() => setShowMobileFilters(false)}>×</button>
                        </div>
                        <FilterSidebar filters={filters} onFilterChange={setFilters} />
                        <button
                            className="btn btn-primary btn-full"
                            onClick={() => setShowMobileFilters(false)}
                        >
                            Apply Filters
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

export default Home
