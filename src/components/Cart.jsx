import CartItem from "./CartItem.jsx";

const Cart = ({cartData, onUpdateQuantity, onRemove, total}) => {
  if (cartData.length === 0) {
    return <div className="empty-cart">Your cart is empty</div>
  }

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {cartData.map(item => (
        <CartItem 
        key={item.id}
        item={item} // we have all items in cartData listed like in format of products.js so we are looping through each product and calling it an item and for each item we are generating a cartItem ,like "hey CartItem, here's one item's data now display this item"
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
        />
      ))}
      <div className="cart-total">
        <h3>Total: ${typeof total === 'number' ? total.toFixed(2) : total}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  )
}

export default Cart