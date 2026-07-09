import Header from "./Header";
import MiniSummary from "./dashboard-components/MiniSummary";
import TopSellingProducts from "./dashboard-components/TopSellingProducts";
import Stats from "./dashboard-components/Stats";
import MonthlySalesChart from "./dashboard-components/MonthlySalesChart";
import OrdersChart from "./dashboard-components/OrdersChart";
import TopProductsChart from "./dashboard-components/TopProductsChart";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const Dashboard = () => {
  return (
    <main className="min-h-screen bg-[#F5F1E8] pl-[10px] md:pl-72 w-full">
      <Header />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Page title */}
        <div>
          <h1
            className="text-2xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Dashboard
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">
            Check your sales, orders, and store performance at a glance.
          </p>
          <div
            className="h-2 mt-4 mb-6 max-w-[220px]"
            style={{
              backgroundImage: `url("${ZARI_PATTERN}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left center",
            }}
          />
        </div>

        {/* Stat cards */}
        <div className="mb-6">
          <Stats />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2 bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5">
            <MonthlySalesChart />
          </div>
          <div className="bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5">
            <OrdersChart />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2 bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5">
            <TopSellingProducts />
          </div>
          <div className="bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5">
            <TopProductsChart />
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white border border-[#EFE8DA] rounded-2xl shadow-sm p-5">
          <MiniSummary />
        </div>
      </div>
    </main>
  );
};

export default Dashboard;