import { useSelector } from "react-redux";
import {
  XAxis,
  YAxis,
  LineChart,
  Line,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { getLastNMonths, formatNumber } from "../../lib/helper";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#EFE8DA] rounded-lg shadow-md px-3 py-2 text-xs">
      <p className="text-[#8C8577] font-medium mb-0.5">{label}</p>
      <p className="text-[#2A2420] font-semibold">
        {formatNumber(payload[0].value)}
      </p>
    </div>
  );
};

const MonthlySalesChart = () => {
  const { monthlySales } = useSelector((state) => state.admin);

  const months = getLastNMonths(6).map((m) => m.month);
  const filled = months.map((m) => {
    const found = monthlySales?.find((item) => item.month === m);
    return { month: m, totalSales: found?.totalSales || 0 };
  });

  const hasData = filled.some((d) => d.totalSales > 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#2A2420]">Monthly Sales</h3>
          <p className="text-xs text-[#8C8577] mt-0.5">Revenue trend, last 6 months</p>
        </div>
        <span className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#8A6D1F] flex items-center justify-center">
          <TrendingUp size={15} />
        </span>
      </div>

      {!hasData ? (
        <div className="h-56 flex items-center justify-center text-sm text-[#8C8577]">
          No sales recorded yet for this period.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={filled} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#EFE8DA" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#8C8577", fontSize: 12 }}
              axisLine={{ stroke: "#EFE8DA" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#8C8577", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatNumber(v)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="totalSales"
              stroke="#8B1E3F"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "#8B1E3F", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#D4AF37", stroke: "#8B1E3F", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default MonthlySalesChart;
