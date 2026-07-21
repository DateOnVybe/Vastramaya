import React from "react";
import { useSelector } from "react-redux";
import { PackageX } from "lucide-react";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const TopSellingProducts = () => {
  const { topSellingProducts } = useSelector((state) => state.admin);

  const data = (topSellingProducts || []).slice(0, 5);
  const maxSold = Math.max(...data.map((p) => p.total_sold || 0), 1);

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#2A2420]">Top Selling Products</h3>
        <p className="text-xs text-[#8C8577] mt-0.5">Ranked by units sold</p>
      </div>

      {data.length === 0 ? (
        <div className="h-56 flex flex-col items-center justify-center text-center">
          <PackageX size={28} className="text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#8C8577]">No sales data yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((product, index) => {
            const share = ((product.total_sold || 0) / maxSold) * 100;
            return (
              <div key={product.id || index} className="flex items-center gap-3">
                <span className="w-5 text-sm font-semibold text-[#8C8577] shrink-0">
                  {index + 1}
                </span>

                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover border border-[#EFE8DA] shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-[#F5F1E8] border border-[#EFE8DA] flex items-center justify-center text-[#D4AF37] shrink-0">
                    <PackageX size={14} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#2A2420] truncate">{product.name}</p>
                    <p className="text-xs text-[#8C8577] shrink-0">
                      {product.total_sold} sold
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-1">
                    <div className="h-1.5 flex-1 rounded-full bg-[#F5F1E8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#D4AF37]"
                        style={{ width: `${share}%` }}
                      />
                    </div>
                    {product.price !== undefined && (
                      <span className="text-xs font-medium text-[#2A2420] shrink-0">
                        {money(product.price)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TopSellingProducts;