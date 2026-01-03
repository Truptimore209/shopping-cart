const { useState } = React;

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container">

      {/* Header */}
      <div className="header">
        <h1>🛒 Shopping Cart</h1>
      </div>

      {/* Products */}
      <div className="section">
        <h2>Products</h2>

        {products.map(product => (
          <div className="product" key={product.id}>
            <span>
              {product.name} - ₹{product.price}
            </span>
            <button onClick={() => addToCart(product)}>
              Add
            </button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div className="section">
        <h2>Cart</h2>

        {cart.length === 0 && (
          <p className="empty">Your cart is empty 🛍️</p>
        )}

        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <span>
              {item.name} × {item.qty} — ₹{item.price * item.qty}
            </span>
            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))}

        <div className="total">
          Total: ₹{total}
        </div>

        {cart.length > 0 && (
          <div className="checkout">
            <button onClick={() => alert("Order placed successfully 🎉")}>
              Checkout
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);