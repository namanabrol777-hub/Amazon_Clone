import { createContext, useContext, useState, useEffect } from 'react'

const ThemeCtx = createContext()

export function ThemeProvider({ children }) {
    // get initial theme from storage or default to light
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('amazon-theme')
        return saved || 'light'
    })

    // apply theme to document and save preference
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('amazon-theme', theme)
    }, [theme])

    function toggleTheme() {
        setTheme(current => current === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeCtx.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeCtx.Provider>
    )
}

export function useTheme() {
    const ctx = useContext(ThemeCtx)
    if (!ctx) {
        throw new Error('useTheme must be used inside ThemeProvider')
    }
    return ctx
}
