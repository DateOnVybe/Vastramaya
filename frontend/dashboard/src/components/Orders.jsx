import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, PackageX, Search, ChevronDown, X } from "lucide-react";
import Header from "./Header";
import {
  deleteOrder,
  fetchAllOrders,
  updateOrderStatus,
} from "../store/slices/orderSlice";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const STATUS_OPTIONS = ["placed", "confirmed", "shipped", "delivered", "cancelled"];

const STATUS_STYLES = {
  placed: "bg-[#8C8577]/10 text-[#5B564E]",
  confirmed: "bg-[#D4AF37]/15 text-[#8A6D1F]",
  shipped: "bg-[#3E6B8A]/10 text-[#3E6B8A]",
  delivered: "bg-[#3E7A4E]/10 text-[#3E7A4E]",
  cancelled: "bg-[#8B1E3F]/10 text-[#8B1E3F]",
};

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.order);

  const [filterByStatus, setFilterByStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null, orderNumber: "" });

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ orderId, status: newStatus }));
  };

  const confirmDelete = () => {
    dispatch(deleteOrder(deleteConfirm.id));
    setDeleteConfirm({ open: false, id: null, orderNumber: "" });
  };

  const filteredOrders = (orders || [])
    .filter((order) => filterByStatus === "All" || order.order_status === filterByStatus)
    .filter((order) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        order.id?.toLowerCase().includes(q) ||
        order.order_number?.toLowerCase().includes(q) ||
        order.addresses?.full_name?.toLowerCase().includes(q) ||
        order.users?.email?.toLowerCase().includes(q)
      );
    });

  return (
    <main className="min-h-screen bg-[#F5F1E8] pl-[10px] md:pl-72 w-full">
      <Header />

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        {/* Page title */}
        <div>
          <h1
            className="text-2xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            All Orders
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">
            Track, update, and manage every order placed on Vastralyam.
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

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-5">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A79E8E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order ID or customer"
              className="w-full rounded-lg border border-[#E7DFD1] bg-white pl-9 pr-3 py-2.5 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {["All", ...STATUS_OPTIONS].map((status) => (
              <button
                key={status}
                onClick={() => setFilterByStatus(status)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition
                  ${
                    filterByStatus === status
                      ? "bg-[#8B1E3F] text-white"
                      : "bg-white text-[#5B564E] border border-[#E7DFD1] hover:border-[#8B1E3F]/40"
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-[#8B1E3F]/8 border border-[#8B1E3F]/20 text-[#8B1E3F] text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Orders list */}
        {loading ? (
          <div className="bg-white border border-[#EFE8DA] rounded-2xl p-16 text-center text-sm text-[#8C8577]">
            Loading orders…
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white border border-[#EFE8DA] rounded-2xl p-16 flex flex-col items-center text-center">
            <PackageX size={32} className="text-[#D4AF37] mb-3" />
            <p className="text-sm font-medium text-[#2A2420]">No orders found</p>
            <p className="text-xs text-[#8C8577] mt-1">
              {search || filterByStatus !== "All"
                ? "Try clearing your search or filter."
                : "New orders will appear here as they come in."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-[#EFE8DA] rounded-2xl shadow-sm px-5 py-5 sm:px-6 sm:py-6"
              >
                {/* Top row: order meta + status + delete */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="text-sm leading-relaxed">
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Order ID:</span>{" "}
                      <span className="text-[#5B564E]">{order.id}</span>
                    </p>
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Status:</span>{" "}
                      <span className="capitalize text-[#5B564E]">{order.order_status}</span>
                    </p>
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Placed At:</span>{" "}
                      <span className="text-[#5B564E]">{formatDate(order.created_at)}</span>
                    </p>
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Total Amount:</span>{" "}
                      <span className="text-[#2A2420] font-medium">{money(order.total_amount)}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="relative">
                      <select
                        value={order.order_status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`appearance-none text-xs font-medium capitalize pl-3 pr-7 py-2 rounded-lg
                          outline-none cursor-pointer border-0 ${
                            STATUS_STYLES[order.order_status] || "bg-[#8C8577]/10 text-[#5B564E]"
                          }`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s} className="text-[#2A2420] bg-white">
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={12}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      />
                    </div>

                    <button
                      onClick={() =>
                        setDeleteConfirm({
                          open: true,
                          id: order.id,
                          orderNumber: order.order_number || order.id,
                        })
                      }
                      className="flex items-center gap-1.5 rounded-lg bg-[#8B1E3F] hover:bg-[#6E1731]
                        text-white text-xs font-medium px-3.5 py-2 transition"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>

                {/* Shipping info */}
                <div className="mt-5 pt-4 border-t border-[#F3EEE2]">
                  <h4 className="text-sm font-semibold text-[#2A2420] mb-1.5">Shipping Info</h4>
                  <div className="text-sm space-y-0.5">
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Name:</span>{" "}
                      <span className="text-[#5B564E]">{order.addresses?.full_name || "—"}</span>
                    </p>
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Phone:</span>{" "}
                      <span className="text-[#5B564E]">{order.addresses?.phone || "—"}</span>
                    </p>
                    <p className="text-[#2A2420]">
                      <span className="font-semibold">Address:</span>{" "}
                      <span className="text-[#5B564E]">
                        {order.addresses
                          ? [
                              order.addresses.address_line1,
                              order.addresses.address_line2,
                              order.addresses.city,
                              `${order.addresses.state} (${order.addresses.pincode})`,
                            ]
                              .filter(Boolean)
                              .join(", ")
                          : "No address on file"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Ordered items */}
                <div className="mt-5 pt-4 border-t border-[#F3EEE2]">
                  <h4 className="text-sm font-semibold text-[#2A2420] mb-3">Ordered Items</h4>
                  <div className="space-y-3">
                    {(order.order_items || []).map((item) => (
                      <div key={item.id} className="flex items-start gap-3">
                        {item.image_url ? (
                          <button
                            type="button"
                            onClick={() => setPreviewImage(item.image_url)}
                            className="shrink-0"
                          >
                            <img
                              src={item.image_url}
                              alt={item.product_name}
                              className="w-12 h-12 rounded-lg object-cover border border-[#EFE8DA] hover:opacity-80 transition"
                            />
                          </button>
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-[#F5F1E8] border border-[#EFE8DA] shrink-0" />
                        )}
                        <div className="text-sm">
                          <p className="text-[#2A2420] font-medium">
                            {item.product_name}
                            {(item.size || item.color) && (
                              <span className="font-normal text-[#8C8577]">
                                {" "}
                                (
                                {[item.color, item.size].filter(Boolean).join(", ")}
                                )
                              </span>
                            )}
                          </p>
                          <p className="text-[#5B564E]">
                            <span className="font-semibold">Qty:</span> {item.quantity} |{" "}
                            <span className="font-semibold">Price:</span> {money(item.price)} |{" "}
                            <span className="font-semibold">Total Price:</span>{" "}
                            {money(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg">
            <h3 className="text-base font-semibold text-[#2A2420]">Delete order?</h3>
            <p className="text-sm text-[#8C8577] mt-2">
              This will permanently remove order{" "}
              <span className="font-medium text-[#2A2420]">#{deleteConfirm.orderNumber}</span>. This
              can't be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteConfirm({ open: false, id: null, orderNumber: "" })}
                className="flex-1 rounded-lg border border-[#E7DFD1] py-2.5 text-sm font-medium text-[#5B564E] hover:bg-[#F5F1E8] transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-[#8B1E3F] py-2.5 text-sm font-medium text-white hover:bg-[#6E1731] transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image preview modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setPreviewImage(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/80 hover:text-white"
            onClick={() => setPreviewImage(null)}
            aria-label="Close preview"
          >
            <X size={22} />
          </button>
          <img
            src={previewImage}
            alt="Order item"
            className="max-w-full max-h-[80vh] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
};

export default Orders;