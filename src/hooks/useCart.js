import { useState, useEffect } from "react";

export function useCart () {
// we are gonna put cart state value in local storage becoz we dont want cart to start empty, and keep it synced to localstorage
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : []

        } catch (error) {
            console.log('Failed to load data from local storage', error)
            return[];
        }
    })

    // persist cart to local storage, whenever something changes in cart this useEffect reloads and update value in localstore 
    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cart))
        } catch (error) {
            console.log('Failed to load data from local storage', error)
        }
    }, [cart])

    // this to sync across tabs, gets value from local storage to keep cart state updated in other opened tabs too 
    // Imagine this: You open your Shopping Cart app in two tabs
    // In Tab 1 → you add an item & In Tab 2 → cart is still old
    // So we need to listen for changes in localStorage.
    useEffect(() => {
        const handleStorage = (e) => {
            if (e.key === 'cart') { 
                try {
                    const newCart = JSON.parse(e.newValue || '[]');
                    setCart(newCart)
                } catch (error) {
                    console.log("Failed to parse cart from localstorage");
                    
                }
            }
        }
        window.addEventListener('storage', handleStorage) // whenever there is an event in local storage then this if block will trigger and try to get latest values from local storage and cart value get updates

        return () => window.removeEventListener('storage', handleStorage) // this is cleanup happening

    },[])

    const addToCart = (product) => {
        setCart(currentCart => {
            const existingItem = currentCart.find(item => item.id === product.id)

            if(existingItem) {
                return currentCart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item)
            }

            return [...currentCart, {...product, quantity: 1}]
        })
    }

    const removeFromCart = (productId) => {
        setCart(currentCart => currentCart.filter(item => item.id !== productId))
    }

    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) return; // block 0 or negative
        setCart(currentCart => currentCart.map(item => item.id === productId ? {...item, quantity} : item))
    }

    const total = () => {
        return cart.reduce((sum, item) => {
            const itemTotal = item.price * (item.quantity || 0);
            return sum + itemTotal;
        }, 0);
    }     //this Calculates total: for each item (price × quantity), then add them all up


    return { cart, addToCart, removeFromCart, updateQuantity, total };
}

