// src/pages/Cart.tsx
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectTotalCount,
  selectTotalPrice,
  removeFromCart,
  setQuantity,
  clearCart,
} from "../features/cart/cartSlice";

function fixExtension(url: string | undefined) {
  if (!url) return "/no-image.png";
  return url.replace(/\.jpg$/i, ".png");
}

export default function Cart() {
  const items = useSelector(selectCartItems);
  const totalCount = useSelector(selectTotalCount);
  const totalPrice = useSelector(selectTotalPrice);
  const dispatch = useDispatch();
  const placeholder = "/no-image.png";

  const handleCheckout = () => {
    dispatch(clearCart());
    alert("Checkout complete! Your cart has been cleared.");
  };

  return (
    <section>
      <h1>Your Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((i) => (
              <li key={i.id} className="cart-item">
                <img
                  src={fixExtension(i.image)}
                  alt={i.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    if (!el.src.endsWith(placeholder)) el.src = placeholder;
                  }}
                />
                <div className="info">
                  <h3>{i.title}</h3>
                  <p>${i.price.toFixed(2)}</p>
                </div>
                <div className="qty">
                  <label htmlFor={`qty-${i.id}`}>Qty</label>
                  <input
                    id={`qty-${i.id}`}
                    type="number"
                    min={1}
                    max={99}
                    value={i.qty}
                    onChange={(e) =>
                      dispatch(setQuantity({ id: i.id, qty: Number(e.target.value) }))
                    }
                  />
                </div>
                <button
                  className="link danger"
                  onClick={() => dispatch(removeFromCart(i.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <div>
              <strong>Total Items:</strong> {totalCount}
            </div>
            <div>
              <strong>Total Price:</strong> ${totalPrice.toFixed(2)}
            </div>
          </div>

          <button className="btn primary" onClick={handleCheckout}>
            Checkout
          </button>
        </>
      )}
    </section>
  );
}
