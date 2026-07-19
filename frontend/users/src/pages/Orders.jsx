import React, { useEffect, useState } from "react";
import { Filter, Package, Truck, CheckCircle, XCircle, ClipboardList } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
 import { fetchMyOrders } from "../store/slices/orderSlice";

const STATUS_OPTIONS = ["all", "placed", "confirmed", "shipped", "delivered", "cancelled"];

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
};

const getStatusIcon = (status) => {
  switch (status) {
    case "placed":
      return <ClipboardList size={16} className="text-[#5B564E]" />;
    case "confirmed":
      return <Package size={16} className="text-[#8A6D1F]" />;
    case "shipped":
      return <Truck size={16} className="text-[#3E6B8A]" />;
    case "delivered":
      return <CheckCircle size={16} className="text-[#3E7A4E]" />;
    case "cancelled":
      return <XCircle size={16} className="text-[#8B1E3F]" />;
    default:
      return <Package size={16} className="text-[#5B564E]" />;
  }
};


const STATUS_STYLES = {
  placed: "bg-[#8C8577]/10 text-[#5B564E]",
  confirmed: "bg-[#D4AF37]/15 text-[#8A6D1F]",
  shipped: "bg-[#3E6B8A]/10 text-[#3E6B8A]",
  delivered: "bg-[#3E7A4E]/10 text-[#3E7A4E]",
  cancelled: "bg-[#8B1E3F]/10 text-[#8B1E3F]",
};

const Orders = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const { myOrders, loading } = useSelector((state) => state.order);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {authUser}=useSelector(state=>state.auth)
  if(!authUser) return navigate("/products")

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const orders = myOrders || [];
  const filteredOrders = orders.filter(
    (order) => statusFilter === "all" || order.order_status === statusFilter
  );

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="mb-6">
          <h1
            className="text-3xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            My Orders
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">Track and review your past purchases.</p>
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <Filter size={14} className="text-[#8C8577] mr-1" />
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition
                ${
                  statusFilter === status
                    ? "bg-[#8B1E3F] text-white"
                    : "bg-white text-[#5B564E] border border-[#E7DFD1] hover:border-[#8B1E3F]/40"
                }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Orders list */}
        {loading ? (
          <div className="text-center py-20 text-sm text-[#8C8577]">Loading your orders…</div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white border border-[#EFE8DA] rounded-2xl p-16 flex flex-col items-center text-center">
            <Package size={32} className="text-[#D4AF37] mb-3" />
            <p className="text-sm font-medium text-[#2A2420]">No orders found</p>
            <p className="text-xs text-[#8C8577] mt-1">
              {statusFilter === "all"
                ? "You haven't placed any orders yet."
                : `No ${statusFilter} orders to show.`}
            </p>
            <Link
              to="/products"
              className="mt-5 inline-block rounded-lg bg-[#8B1E3F] text-white text-sm font-medium
                px-6 py-2.5 hover:bg-[#6E1731] transition-colors"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => navigate(`/orders/${order.id}`)}
                className="bg-white border border-[#EFE8DA] rounded-2xl p-5 cursor-pointer hover:border-[#8B1E3F]/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#F5F1E8] flex items-center justify-center shrink-0">
                      {getStatusIcon(order.order_status)}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#2A2420]">#{order.order_number}</p>
                      <p className="text-xs text-[#8C8577] mt-0.5">
                        Placed {formatDate(order.created_at)} · {order.order_items?.length || 0} item
                        {order.order_items?.length === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full capitalize
                        ${STATUS_STYLES[order.order_status] || "bg-[#8C8577]/10 text-[#5B564E]"}`}
                    >
                      {order.order_status}
                    </span>
                    <p className="text-sm font-semibold text-[#2A2420] mt-2">
                      {money(order.total_price)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;