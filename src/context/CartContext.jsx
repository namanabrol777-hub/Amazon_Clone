import { createContext, useContext, useReducer, useEffect } from 'react'

const CartCtx = createContext()

// cart actions
const ACTIONS = {
    ADD: 'ADD_TO_CART',
    REMOVE: 'REMOVE_FROM_CART',
    UPDATE_QTY: 'UPDATE_QUANTITY',
    CLEAR: 'CLEAR_CART',
    LOAD: 'LOAD_CART'
}

function cartReducer(state, action) {
    switch (action.type) {
        case ACTIONS.ADD: {
            // check if item already in cart
            const existing = state.items.find(item => item.id === action.payload.id)

            if (existing) {
                // update quantity of existing item
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
                            : item
                    )
                }
            }

            // add new item
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }]
            }
        }

        case ACTIONS.REMOVE:
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            }

        case ACTIONS.UPDATE_QTY:
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: Math.max(1, action.payload.quantity) }
                        : item
                )
            }

        case ACTIONS.CLEAR:
            return { ...state, items: [] }

        case ACTIONS.LOAD:
            return { ...state, items: action.payload }

        default:
            return state
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [] })

    // load cart from localStorage on first render
    useEffect(() => {
        try {
            const saved = localStorage.getItem('amazon-cart')
            if (saved) {
                dispatch({ type: ACTIONS.LOAD, payload: JSON.parse(saved) })
            }
        } catch (err) {
            console.error('Could not load cart from storage', err)
        }
    }, [])

    // save cart whenever it changes
    useEffect(() => {
        localStorage.setItem('amazon-cart', JSON.stringify(state.items))
    }, [state.items])

    // helper functions
    function addToCart(product, qty = 1) {
        dispatch({ type: ACTIONS.ADD, payload: { ...product, quantity: qty } })
    }

    function removeFromCart(productId) {
        dispatch({ type: ACTIONS.REMOVE, payload: productId })
    }

    function updateQuantity(productId, qty) {
        dispatch({ type: ACTIONS.UPDATE_QTY, payload: { id: productId, quantity: qty } })
    }

    function clearCart() {
        dispatch({ type: ACTIONS.CLEAR })
    }

    function getCartTotal() {
        return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }

    function getCartCount() {
        return state.items.reduce((count, item) => count + item.quantity, 0)
    }

    const value = {
        cart: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount
    }

    return (
        <CartCtx.Provider value={value}>
            {children}
        </CartCtx.Provider>
    )
}

export function useCart() {
    const ctx = useContext(CartCtx)
    if (!ctx) {
        throw new Error('useCart must be used inside CartProvider')
    }
    return ctx
}
