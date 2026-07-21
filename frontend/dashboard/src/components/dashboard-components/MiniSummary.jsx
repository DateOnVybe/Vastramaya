import React from "react";
import { Wallet, PackageCheck, TrendingUp, TrendingDown, AlertTriangle, BarChart4, UserPlus } from "lucide-react";
import { useSelector } from "react-redux";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const MiniSummary = () => {
  const {
    orderStatusCounts,
    topSellingProducts,
    lowStockProducts,
    revenueGrowth,
    newUsersThisMonth,
    currentMonthSales,
  } = useSelector((state) => state.admin);

  const totalOrders = Object.values(orderStatusCounts || {}).reduce(
    (acc, count) => acc + count,
    0
  );

  const growthIsPositive = (revenueGrowth || "").includes("+");
  const growthValue = (revenueGrowth || "0%").replace("+", "").replace("-", "");

  const topProduct = topSellingProducts?.[0];

  const summary = [
    {
      text: "Total Sales This Month",
      subText: money(currentMonthSales),
      icon: Wallet,
    },
    {
      text: "Total Orders Placed",
      subText: `${totalOrders} orders`,
      icon: PackageCheck,
    },
    {
      text: "Top Selling Product",
      subText: topProduct ? `${topProduct.name} (${topProduct.total_sold} sold)` : "No sales yet",
      icon: BarChart4,
    },
    {
      text: "Revenue Growth",
      subText: `${growthIsPositive ? "Up" : "Down"} ${growthValue} vs last month`,
      icon: growthIsPositive ? TrendingUp : TrendingDown,
      tone: growthIsPositive ? "positive" : "negative",
    },
    {
      text: "New Customers This Month",
      subText: `${newUsersThisMonth || 0} new customers`,
      icon: UserPlus,
    },
    {
      text: "Low Stock Alert",
      subText: `${lowStockProducts || 0} product${lowStockProducts === 1 ? "" : "s"} running low`,
      icon: AlertTriangle,
      tone: lowStockProducts > 0 ? "negative" : undefined,
    },
  ];

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#2A2420]">At a Glance</h3>
        <p className="text-xs text-[#8C8577] mt-0.5">This month's quick summary</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {summary.map((item) => {
          const Icon = item.icon;
          const iconTone =
            item.tone === "positive"
              ? "bg-[#3E7A4E]/10 text-[#3E7A4E]"
              : item.tone === "negative"
              ? "bg-[#8B1E3F]/10 text-[#8B1E3F]"
              : "bg-[#D4AF37]/10 text-[#8A6D1F]";

          return (
            <div key={item.text} className="flex items-start gap-3">
              <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${iconTone}`}>
                <Icon size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#8C8577] uppercase tracking-wide">
                  {item.text}
                </p>
                <p className="text-sm text-[#2A2420] mt-0.5 truncate">{item.subText}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MiniSummary;