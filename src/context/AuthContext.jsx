import { createContext, useContext, useReducer, useEffect } from 'react'

const AuthCtx = createContext()

// action types
const AUTH_ACTIONS = {
    LOGIN: 'LOGIN',
    LOGOUT: 'LOGOUT',
    SIGNUP: 'SIGNUP'
}

function authReducer(state, action) {
    switch (action.type) {
        case AUTH_ACTIONS.LOGIN:
        case AUTH_ACTIONS.SIGNUP:
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            }
        case AUTH_ACTIONS.LOGOUT:
            return {
                ...state,
                user: null,
                isAuthenticated: false
            }
        default:
            return state
    }
}

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, {
        user: null,
        isAuthenticated: false
    })

    // check for saved user on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('amazon-user')
        if (savedUser) {
            try {
                dispatch({ type: AUTH_ACTIONS.LOGIN, payload: JSON.parse(savedUser) })
            } catch (e) {
                console.error('Failed to parse saved user', e)
            }
        }
    }, [])

    // persist user to localStorage
    useEffect(() => {
        if (state.isAuthenticated && state.user) {
            localStorage.setItem('amazon-user', JSON.stringify(state.user))
        } else {
            localStorage.removeItem('amazon-user')
        }
    }, [state.isAuthenticated, state.user])

    function login(email, pwd) {
        // get all users from storage
        const users = JSON.parse(localStorage.getItem('amazon-users') || '[]')
        const found = users.find(u => u.email === email && u.password === pwd)

        if (found) {
            // dont store password in session
            const { password, ...userInfo } = found
            dispatch({ type: AUTH_ACTIONS.LOGIN, payload: userInfo })
            return { success: true }
        }

        return { success: false, error: 'Invalid email or password' }
    }

    function signup(name, email, pwd) {
        const users = JSON.parse(localStorage.getItem('amazon-users') || '[]')

        // check if email already used
        if (users.some(u => u.email === email)) {
            return { success: false, error: 'Email already registered' }
        }

        // create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: pwd,
            createdAt: new Date().toISOString()
        }

        // save to users list
        users.push(newUser)
        localStorage.setItem('amazon-users', JSON.stringify(users))

        // auto login
        const { password, ...userInfo } = newUser
        dispatch({ type: AUTH_ACTIONS.SIGNUP, payload: userInfo })

        return { success: true }
    }

    function logout() {
        dispatch({ type: AUTH_ACTIONS.LOGOUT })
    }

    return (
        <AuthCtx.Provider value={{
            user: state.user,
            isAuthenticated: state.isAuthenticated,
            login,
            signup,
            logout
        }}>
            {children}
        </AuthCtx.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthCtx)
    if (!ctx) {
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return ctx
}
