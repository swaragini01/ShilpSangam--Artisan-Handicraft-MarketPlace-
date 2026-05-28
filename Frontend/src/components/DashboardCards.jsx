import { BadgeCheck, Bell, Heart, Package, ShoppingBag, TrendingUp } from "lucide-react";

const cards = [
  { label: "Active Listings", value: "12", icon: Package },
  { label: "Monthly Orders", value: "48", icon: ShoppingBag },
  { label: "Saved Items", value: "26", icon: Heart },
  { label: "Buyer Reach", value: "+18%", icon: TrendingUp }
];

export default function DashboardCards({ status }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <div className="dashboard-card md:col-span-2 xl:col-span-1">
        <BadgeCheck className="text-gold" />
        <p className="text-sm text-smoke">KYC Status</p>
        <h3 className="text-xl font-semibold">{status === "approved" ? "Verified Artisan" : status === "pending" ? "Under Verification" : "Incomplete"}</h3>
      </div>
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="dashboard-card">
          <Icon className="text-copper" />
          <p className="text-sm text-smoke">{label}</p>
          <h3 className="text-xl font-semibold">{value}</h3>
        </div>
      ))}
      <div className="dashboard-card md:col-span-2 xl:col-span-4">
        <div className="flex items-center gap-3">
          <Bell className="text-gold" />
          <div>
            <h3 className="font-semibold">Recent Activity</h3>
            <p className="text-sm text-smoke">Blue pottery vase saved by 4 buyers, one order awaiting dispatch, and KYC documents ready for admin review.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
