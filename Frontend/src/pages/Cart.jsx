import { useState } from "react";
import { ArrowLeft, LockKeyhole, Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import { marketplaceApi } from "../lib/api.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useCartStore } from "../store/useCartStore.js";

const emptyAddress = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: ""
};

export default function Cart() {
  const { items, updateQty, removeItem, total, clear } = useCartStore();
  const user = useAuthStore((state) => state.user);
  const storageKey = `buyer_delivery_address_${user?.email || "guest"}`;
  const [address, setAddress] = useState(() => JSON.parse(localStorage.getItem(storageKey) || "null") || emptyAddress);
  const subtotal = total();
  const shipping = 0;
  const discount = items.length ? 100 : 0;
  const grandTotal = Math.max(subtotal + shipping - discount, 0);
  const addressComplete = ["fullName", "phone", "address", "city", "state", "pincode"].every((key) => address[key]?.trim());

  function updateAddress(key, value) {
    setAddress((current) => {
      const nextAddress = { ...current, [key]: value };
      localStorage.setItem(storageKey, JSON.stringify(nextAddress));
      return nextAddress;
    });
  }

  async function checkout() {
    if (!addressComplete) {
      alert("Please add the complete delivery address before checkout.");
      return;
    }
    localStorage.setItem(storageKey, JSON.stringify(address));
    try {
      await marketplaceApi.createOrder(items.map((item) => ({
        productId: item.id,
        quantity: item.qty,
        priceAtPurchase: item.price
      })), address);
      await marketplaceApi.createPayment({ amount: grandTotal, currency: "INR" });
      clear();
      alert("Payment order created. Connect Razorpay Checkout key in production.");
    } catch {
      const demoOrders = JSON.parse(localStorage.getItem("buyer_orders") || "[]");
      localStorage.setItem("buyer_orders", JSON.stringify([{ items, address, total: grandTotal, createdAt: new Date().toISOString() }, ...demoOrders]));
      alert("Demo checkout ready. Start backend and login with a valid token to create Razorpay orders.");
    }
  }

  return (
    <section className="cart-page">
      <h1>Your Cart ({items.length} Items)</h1>
      <div className="cart-layout">
        <div className="cart-table">
          <div className="cart-header"><span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span /></div>
          {items.length === 0 && <div className="dashboard-panel">Your cart is empty. Explore handmade collections from the homepage.</div>}
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <div className="cart-product">
                <img src={item.image} alt={item.title} onError={(event) => { event.currentTarget.src = item.fallbackImage || "/logo.jpeg"; }} />
                <div>
                  <h2>{item.title}</h2>
                  <p>({item.category})</p>
                </div>
              </div>
              <strong>Rs. {item.price.toLocaleString("en-IN")}</strong>
              <div className="quantity-stepper">
                <button onClick={() => updateQty(item.id, item.qty - 1)} disabled={item.qty <= 1}><Minus size={13} /></button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} disabled={item.qty >= item.stock}><Plus size={13} /></button>
              </div>
              <strong>Rs. {(item.price * item.qty).toLocaleString("en-IN")}</strong>
              <button className="trash-button" onClick={() => removeItem(item.id)}><Trash2 size={15} /></button>
            </div>
          ))}
          <a className="continue-link" href="/"><ArrowLeft size={14} /> Continue Shopping</a>
        </div>
        <aside className="checkout-card">
          <h2>Order Summary</h2>
          <div className="delivery-address">
            <h3>Delivery Address</h3>
            <label>Full Name<input required value={address.fullName} onChange={(event) => updateAddress("fullName", event.target.value)} /></label>
            <label>Phone<input required value={address.phone} onChange={(event) => updateAddress("phone", event.target.value)} /></label>
            <label>Address<textarea required value={address.address} onChange={(event) => updateAddress("address", event.target.value)} /></label>
            <div className="address-grid">
              <label>City<input required value={address.city} onChange={(event) => updateAddress("city", event.target.value)} /></label>
              <label>State<input required value={address.state} onChange={(event) => updateAddress("state", event.target.value)} /></label>
              <label>Pincode<input required value={address.pincode} onChange={(event) => updateAddress("pincode", event.target.value)} /></label>
            </div>
          </div>
          <p><span>Subtotal</span><span>Rs. {subtotal.toLocaleString("en-IN")}</span></p>
          <p><span>Delivery</span><span>Rs. {shipping.toLocaleString("en-IN")}</span></p>
          <p><span>Discount</span><span>- Rs. {discount.toLocaleString("en-IN")}</span></p>
          <p className="total"><span>Total</span><span>Rs. {grandTotal.toLocaleString("en-IN")}</span></p>
          <button className="primary-button w-full justify-center" disabled={!items.length || !addressComplete} onClick={checkout}>Proceed to Checkout</button>
          <small><LockKeyhole size={13} /> Secure Payments</small>
        </aside>
      </div>
      <div className="cart-benefits">
        <div><ShieldCheck size={26} /><span>Secure Payments</span><small>100% Safe & Secure</small></div>
        <div><ShieldCheck size={26} /><span>Easy Returns</span><small>Within 7 Days</small></div>
        <div><Truck size={26} /><span>Pan India Delivery</span><small>Bringing Art to You.</small></div>
      </div>
    </section>
  );
}
