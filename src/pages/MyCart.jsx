import React from "react";
import { useSelector, useDispatch } from "react-redux";
import CartItem from "../components/CartItem";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/carts/actions";

const MyCart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  // คำนวณราคารวม
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = 4.99;
  const total = subtotal + shipping;

  const updateQuantity = (id, change) => {
    if (change === 1) {
      dispatch(increaseQuantity(id));
    } else if (change === -1) {
      dispatch(decreaseQuantity(id));
    }
  };

  const removeItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="min-h-screen bg-base-300 p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-base-content">
          Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Cart Items */}
          <div className="flex-1">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                />
              ))
            ) : (
              <div className="alert alert-info">
                <span>Your cart is empty.</span>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:w-96">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title mb-4">Summary</h2>

                <div className="flex justify-between text-base-content/70 mb-2">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>

                {/* จุดที่ Error ของคุณเกิดแถวๆ นี้ (ลืมปิดแท็ก) */}
                <div className="flex justify-between text-base-content/70 mb-4 pb-4 border-b border-base-200">
                  <span>Shipping</span>
                  <span>${shipping}</span>
                </div>

                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-lg">Total</span>
                  <div className="text-right">
                    <div className="font-bold text-lg">
                      $
                      {total.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}{" "}
                      USD
                    </div>
                    <span className="text-xs text-base-content/50">
                      including VAT
                    </span>
                  </div>
                </div>

                <div className="card-actions mt-6">
                  <button className="btn btn-primary btn-block text-white text-lg">
                    Check out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCart;
