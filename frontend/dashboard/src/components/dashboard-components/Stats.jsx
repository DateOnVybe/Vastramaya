import React, { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Wallet, CalendarClock, Users } from "lucide-react";
import { useSelector } from "react-redux";
import { formatNumber } from "../../lib/helper";

const Stats = () => {
  const [revenueChange, setRevenueChange] = useState({ text: "0%", isPositive: true });

  const { totalRevenueAllTime, todayRevenue, yesterdayRevenue, totalUsersCount } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    const change =
      yesterdayRevenue === 0 ? 100 : ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100;

    const rounded = change.toFixed(2);
    setRevenueChange({
      text: `${change > 0 ? "+" : ""}${rounded}%`,
      isPositive: change >= 0,
    });
  }, [todayRevenue, yesterdayRevenue]);

  const stats = [
    {
      title: "Today's Revenue",
      value: formatNumber(todayRevenue || 0),
      change: revenueChange,
      icon: CalendarClock,
    },
    {
      title: "Total Revenue (All Time)",
      value: formatNumber(totalRevenueAllTime || 0),
      change: null,
      icon: Wallet,
    },
    {
      title: "Total Users",
      value: totalUsersCount || 0,
      change: null,
      icon: Users,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className="bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5 flex items-start justify-between"
          >
            <div>
              <p className="text-xs font-medium text-[#8C8577] uppercase tracking-wide">
                {stat.title}
              </p>
              <p className="text-2xl font-semibold text-[#2A2420] mt-1.5">{stat.value}</p>

              {stat.change && (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium mt-2 px-2 py-0.5 rounded-full
                    ${
                      stat.change.isPositive
                        ? "bg-[#3E7A4E]/10 text-[#3E7A4E]"
                        : "bg-[#8B1E3F]/10 text-[#8B1E3F]"
                    }`}
                >
                  {stat.change.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change.text} vs yesterday
                </span>
              )}
            </div>

            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 text-[#8A6D1F] flex items-center justify-center shrink-0">
              <Icon size={18} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stats;