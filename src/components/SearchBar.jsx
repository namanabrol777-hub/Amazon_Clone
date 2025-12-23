import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce.js'
import { categories } from '../data/products.js'

// search bar component with category dropdown
function SearchBar() {
    const [searchParams] = useSearchParams()
    const [searchText, setSearchText] = useState(searchParams.get('search') || '')
    const [selectedCat, setSelectedCat] = useState(searchParams.get('category') || 'All Categories')
    const navigate = useNavigate()

    // debounce search text to avoid too many url updates
    const debouncedText = useDebounce(searchText, 300)

    function handleSubmit(e) {
        e.preventDefault()

        // build the query string
        const params = new URLSearchParams()
        if (debouncedText) {
            params.set('search', debouncedText)
        }
        if (selectedCat && selectedCat !== 'All Categories') {
            params.set('category', selectedCat)
        }

        navigate(`/?${params.toString()}`)
    }

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <select
                className="search-category"
                value={selectedCat}
                onChange={e => setSelectedCat(e.target.value)}
            >
                {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>

            <input
                type="text"
                className="search-input"
                placeholder="Search Amazon.clone"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
            />

            <button type="submit" className="search-btn" aria-label="Search">
                <svg viewBox="0 0 24 24" className="search-icon">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                </svg>
            </button>
        </form>
    )
}

export default SearchBar
