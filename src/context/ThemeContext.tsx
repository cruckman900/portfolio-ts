// context/ThemeContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { themeOptions } from '@/data/themeOptions'

const defaultTheme = 'dark'

const isValidTheme = (value: string | null): value is string =>
    themeOptions.some(option => option.value === value)

interface ThemeContextType {
    theme: string;
    setTheme: (val: string) => void;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: defaultTheme,
    setTheme: () => { },
})

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setThemeState] = useState(defaultTheme)

    const updateTheme = (val: string) => {
        const nextTheme = isValidTheme(val) ? val : defaultTheme
        setThemeState(nextTheme)
        document.documentElement.setAttribute('data-theme', nextTheme)
        try {
            localStorage.setItem('theme', nextTheme)
        } catch {
            // The theme still works for this visit if storage is unavailable.
        }
        window.dispatchEvent(new Event('themeChange'))
    }

    useEffect(() => {
        let stored: string | null = null
        try {
            stored = localStorage.getItem('theme')
        } catch {
            // Use the default when storage is blocked.
        }
        const initialTheme = isValidTheme(stored) ? stored : defaultTheme
        document.documentElement.setAttribute('data-theme', initialTheme)
        setThemeState(initialTheme)
        window.dispatchEvent(new Event('themeChange'))
    }, [])

    return (
        <ThemeContext.Provider value={{ theme, setTheme: updateTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext)
