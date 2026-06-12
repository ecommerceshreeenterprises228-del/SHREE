import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../redux/slices/cartSlice';
import './Pages.css';

const Cart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.product._id} className="cart-item">
                <h4>{item.product.title}</h4>
                <p>₹{item.price}</p>
                <input 
                  type="number" 
                  min="1" 
                  value={item.quantity}
                  onChange={(e) => dispatch(updateQuantity({ id: item.product._id, quantity: parseInt(e.target.value) }))}
                />
                <button onClick={() => dispatch(removeFromCart(item.product._id))}>Remove</button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>Total: ₹{cart.totalPrice}</p>
            <Link to="/checkout" className="checkout-button">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
