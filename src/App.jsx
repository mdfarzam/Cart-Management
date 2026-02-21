import './App.css'
import { useCart } from "./hooks/useCart"
import { products } from './data/products';
import ProductCard from "./components/ProductCard"
import Cart from "./components/Cart"

function App() {
  
  const {cart, addToCart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <>
     <div className='app'>
      <header>
        <h1>Shopping Cart</h1>
      </header>
      <main className="app-main">
        <section className="products-section">
        {products.map(product => (
          <ProductCard
           key={product.id}
           product={product} // here we are giving the child this product data to use it
           onAddToCart={addToCart}
          />
        ))}
        </section>
        <section className="cart-section">
        <Cart
        cartData={cart}
        onUpdateQuantity={updateQuantity} // left side is the name child uses and right side is variable from this file
        onRemove={removeFromCart}
        total={total()}
        />
        </section>
      </main>
     </div>
    </>
  )
}

export default App


/* NOTES

The component that uses another component is the parent. The component being used is the child. whoever writes the JSX tag is the parent.

App.jsx          ← Grandparent (owns everything)
├── ProductCard  ← Child of App
└── Cart         ← Child of App
    └── CartItem ← Child of Cart (grandchild of App)

App.jsx owns:  cart = [{id:1, name:"Macbook", price:99, quantity:2}]
│
│  passes entire cart array down
▼
Cart.jsx receives: cart (the whole array)
│  loops through it with .map()
│  for each item in cart...
│
│  passes ONE item down
▼
CartItem.jsx receives: item (just one object like {id:1, name:"Macbook"...})
   displays: item.name, item.price, item.quantity



// one example of prop from parent to child:
// Parent
function Parent() {
  const myName = "Rahul"
  const myAge = 19

  return <Child name={myName} age={myAge} />
  //            ↑ label       ↑ actual value
}

// Child
function Child({ name, age }) {
  //             ↑ unpacking what parent gave
  return <p>I am {name} and I am {age} years old</p>
}

// Output: I am Rahul and I am 19 years old


*/