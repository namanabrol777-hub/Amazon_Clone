import { useState, useEffect } from 'react'

/**
 * custom hook to debounce a value
 * useful for search inputs so we dont spam the filter on every keystroke
 * 
 * @param {any} val - the value to debounce  
 * @param {number} wait - delay in ms (default 300)
 */
export function useDebounce(val, wait = 300) {
    const [debouncedVal, setDebouncedVal] = useState(val)

    useEffect(() => {
        // set up timer to update debounced value after delay
        const timerId = setTimeout(() => {
            setDebouncedVal(val)
        }, wait)

        // cleanup - cancel timer if value changes before delay completes
        return () => clearTimeout(timerId)
    }, [val, wait])

    return debouncedVal
}
