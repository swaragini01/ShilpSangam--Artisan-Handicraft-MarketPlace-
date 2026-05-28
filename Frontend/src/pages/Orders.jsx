import { PackageCheck, Truck } from "lucide-react";
import { useCartStore } from "../store/useCartStore.js";
import { useAuthStore } from "../store/useAuthStore.js";

export default function Orders() {
  const items = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const savedAddress = JSON.parse(localStorage.getItem(`buyer_delivery_address_${user?.email || "guest"}`) || "null");

  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Orders</span>
        <h1>Your order activity</h1>
        <p>Track product selections, delivery details, and handmade order progress from one place.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="dashboard-panel">
          <h2><PackageCheck size={18} /> Current Bag</h2>
          <p>{items.length ? items.map((item) => `${item.title} x ${item.qty}`).join(", ") : "No active cart items."}</p>
        </div>
        <div className="dashboard-panel">
          <h2><Truck size={18} /> Delivery Address</h2>
          <p>{savedAddress ? `${savedAddress.fullName}, ${savedAddress.phone}, ${savedAddress.address}, ${savedAddress.city}, ${savedAddress.state} - ${savedAddress.pincode}` : "Add your delivery address in cart before checkout."}</p>
        </div>
      </div>
    </section>
  );
}
