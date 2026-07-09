import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Award } from "lucide-react";

const BAR_COLORS = ["#8B1E3F", "#A33A56", "#BB566D", "#D4AF37"];

const TopProductsChart = () => {
  const { topSellingProducts } = useSelector((state) => state.admin);

  const data = (topSellingProducts || []).slice(0, 5);

  const CustomYAxisTick = ({ x, y, payload }) => (
    <foreignObject x={x - 36} y={y - 16} width={32} height={32}>
      <img
        src={payload.value}
        alt="product"
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          objectFit: "cover",
          border: "1.5px solid #EFE8DA",
        }}
      />
    </foreignObject>
  );

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length > 0) {
      const product = payload[0].payload;
      return (
        <div className="bg-white border border-[#EFE8DA] rounded-lg shadow-md px-3 py-2 text-xs">
          <p className="font-semibold text-[#2A2420]">{product.name}</p>
          <p className="text-[#8C8577] mt-0.5">{product.total_sold} sold</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#2A2420]">Top Products</h3>
          <p className="text-xs text-[#8C8577] mt-0.5">By units sold</p>
        </div>
        <span className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#8A6D1F] flex items-center justify-center">
          <Award size={15} />
        </span>
      </div>

      {data.length === 0 ? (
        <div className="h-56 flex items-center justify-center text-sm text-[#8C8577]">
          No sales data yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 16, left: 8, bottom: 0 }}
            barCategoryGap={14}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="image"
              width={44}
              tickLine={false}
              axisLine={false}
              tick={<CustomYAxisTick />}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F5F1E8" }} />
            <Bar dataKey="total_sold" radius={[0, 6, 6, 0]} barSize={20}>
              {data.map((_, index) => (
                <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default TopProductsChart;