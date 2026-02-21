const ProductCard = ({product, onAddToCart}) => {  // product and onAddToCart are now available here

  return (
    <div className="product-card">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>
        <button onClick={() => onAddToCart(product)}>Add To Cart</button>
    </div>
  )
}

export default ProductCard