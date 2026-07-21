import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Star,
  PackageX,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Header from "./Header";
import CreateProductModal from "../modals/CreateProductModal";
import UpdateProductModal from "../modals/UpdateProductModal";
import {ViewProductModal}from "../modals/ViewProductModal";
import { fetchAllProducts, deleteProduct } from "../store/slices/productsSlice";
import {
  toggleCreateProductModal,
  toggleUpdateProductModal,
  toggleViewProductModal,
} from "../store/slices/extraSlice";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const money = (n) => `$${Number(n || 0).toFixed(2)}`;

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [page, setPage] = useState(1);
  const [maxPage, setMaxPage] = useState(null);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null, name: "" });

  const dispatch = useDispatch();
  const {
    isViewProductModalOpened,
    isCreateProductModalOpened,
    isUpdateProductModalOpened,
  } = useSelector((state) => state.extra);

  const { loading, products, totalProducts ,  fetchingProducts } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchAllProducts(page));
  }, [dispatch, page]);

  useEffect(() => {
    if (totalProducts !== undefined) {
      const newMax = Math.ceil(totalProducts / 10);
      setMaxPage(newMax || 1);
    }
  }, [totalProducts]);

  useEffect(() => {
    if (maxPage && page > maxPage) {
      setPage(maxPage);
    }
  }, [maxPage, page]);

  const openCreate = () => {
    setSelectedProduct(null);
    dispatch(toggleCreateProductModal());
  };

  const openRow = (product) => {
    setSelectedProduct(product);
    dispatch(toggleViewProductModal());
  };

  const openEdit = (e, product) => {
    e.stopPropagation();
    setSelectedProduct(product);
    dispatch(toggleUpdateProductModal());
  };

  const openDeleteConfirm = (e, product) => {
    e.stopPropagation();
    setDeleteConfirm({ open: true, id: product.id, name: product.name });
  };

  const confirmDelete = () => {
    dispatch(deleteProduct(deleteConfirm.id));
    setDeleteConfirm({ open: false, id: null, name: "" });
  };

  const filteredProducts = (products || []).filter((p) => {
    if (!search.trim()) return true;
    return p.name?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <main className="min-h-screen bg-[#F5F1E8] pl-[10px] md:pl-72 w-full">
      <Header />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        {/* Page title */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1
              className="text-2xl text-[#2A2420]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              All Products
            </h1>
            <p className="text-sm text-[#8C8577] mt-1">
              Manage the saree catalog — add, edit, and track stock.
            </p>
            <div
              className="h-2 mt-4 max-w-[220px]"
              style={{
                backgroundImage: `url("${ZARI_PATTERN}")`,
                backgroundRepeat: "repeat-x",
                backgroundPosition: "left center",
              }}
            />
          </div>

          <button
            onClick={openCreate}
            className="flex items-center gap-1.5 rounded-lg bg-[#8B1E3F] hover:bg-[#6E1731]
              text-white text-sm font-medium px-4 py-2.5 transition shrink-0"
          >
            <Plus size={16} /> Add Product
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mt-6 mb-5">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A79E8E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
              className="w-full rounded-lg border border-[#E7DFD1] bg-white pl-9 pr-3 py-2.5 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
          </div>
          <p className="text-xs text-[#8C8577] shrink-0 hidden sm:block">
            {totalProducts ?? 0} product{totalProducts === 1 ? "" : "s"} total
          </p>
        </div>

        {/* Table card */}
        <div className="bg-white border border-[#EFE8DA] rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-16 text-center text-sm text-[#8C8577]">Loading products…</div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-16 flex flex-col items-center text-center">
              <PackageX size={32} className="text-[#D4AF37] mb-3" />
              <p className="text-sm font-medium text-[#2A2420]">No products found</p>
              <p className="text-xs text-[#8C8577] mt-1">
                {search ? "Try a different search." : "Add your first saree to get started."}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <table className="w-full text-sm hidden md:table">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-[#8C8577] border-b border-[#EFE8DA]">
                    <th className="px-5 py-3 font-medium">Product</th>
                    <th className="px-3 py-3 font-medium">Category</th>
                    <th className="px-3 py-3 font-medium">Price</th>
                    <th className="px-3 py-3 font-medium">Stock</th>
                    <th className="px-3 py-3 font-medium">Rating</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => {
                    const lowStock = product.stock_qty <= 5;
                    return (
                      <tr
                        key={product.id}
                        onClick={() => openRow(product)}
                        className="border-b border-[#F3EEE2] last:border-0 hover:bg-[#F9F6EF] transition cursor-pointer"
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            {product.images?.[0] ? (
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-10 h-10 rounded-md object-cover border border-[#EFE8DA]"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-md bg-[#F5F1E8] border border-[#EFE8DA] flex items-center justify-center text-[#D4AF37]">
                                <PackageX size={16} />
                              </div>
                            )}
                            <span className="font-medium text-[#2A2420] truncate max-w-[220px]">
                              {product.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-[#5B564E]">
                          {product.categories?.name || "Uncategorized"}
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-[#2A2420]">
                              {money(product.discount_price || product.price)}
                            </span>
                            {product.discount_price && (
                              <span className="text-xs text-[#A79E8E] line-through">
                                {money(product.price)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full
                              ${
                                !product.in_stock
                                  ? "bg-[#8B1E3F]/10 text-[#8B1E3F]"
                                  : lowStock
                                  ? "bg-[#D4AF37]/15 text-[#8A6D1F]"
                                  : "bg-[#3E7A4E]/10 text-[#3E7A4E]"
                              }`}
                          >
                            {!product.in_stock ? "Out of stock" : product.stock_qty}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1 text-[#2A2420]">
                            <Star size={13} className="text-yellow-500 fill-yellow-500" />
                            <span>{product.rating_avg || 0}</span>
                            <span className="text-xs text-[#8C8577]">
                              ({product.rating_count || 0})
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={(e) => openEdit(e, product)}
                              className="flex items-center gap-1 text-xs font-medium text-white
                                bg-[#8B1E3F] hover:bg-[#6E1731] rounded-md px-2.5 py-1.5 transition"
                            >
                              <Pencil size={12} /> Edit
                            </button>
                            <button
                              onClick={(e) => openDeleteConfirm(e, product)}
                              className="flex items-center gap-1 text-xs font-medium text-[#8B1E3F]
                                bg-[#8B1E3F]/8 hover:bg-[#8B1E3F]/15 rounded-md px-2.5 py-1.5 transition"
                            >
                              <Trash2 size={12} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-[#F3EEE2]">
                {filteredProducts.map((product) => {
                  const lowStock = product.stock_qty <= 5;
                  return (
                    <div
                      key={product.id}
                      onClick={() => openRow(product)}
                      className="p-4 flex items-center gap-3 cursor-pointer active:bg-[#F9F6EF]"
                    >
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 rounded-md object-cover border border-[#EFE8DA] shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-md bg-[#F5F1E8] border border-[#EFE8DA] flex items-center justify-center text-[#D4AF37] shrink-0">
                          <PackageX size={16} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-[#2A2420] font-medium truncate">{product.name}</p>
                        <p className="text-xs text-[#8C8577] truncate">
                          {product.categories?.name || "Uncategorized"}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm font-medium text-[#2A2420]">
                            {money(product.discount_price || product.price)}
                          </span>
                          <span className="text-xs flex items-center gap-0.5 text-[#2A2420]">
                            <Star size={11} className="text-yellow-500 fill-yellow-500" />
                            {product.rating_avg || 0}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full
                              ${
                                !product.in_stock
                                  ? "bg-[#8B1E3F]/10 text-[#8B1E3F]"
                                  : lowStock
                                  ? "bg-[#D4AF37]/15 text-[#8A6D1F]"
                                  : "bg-[#3E7A4E]/10 text-[#3E7A4E]"
                              }`}
                          >
                            {!product.in_stock ? "Out" : product.stock_qty}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <button
                          onClick={(e) => openEdit(e, product)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-[#8B1E3F] text-white"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={(e) => openDeleteConfirm(e, product)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-[#8B1E3F]/10 text-[#8B1E3F]"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Pagination */}
        {maxPage > 1 && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1.5 text-sm font-medium text-[#5B564E] hover:text-[#8B1E3F]
                disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <p className="text-xs text-[#8C8577]">
              Page {page} of {maxPage}
            </p>
            <button
              onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              disabled={page === maxPage}
              className="flex items-center gap-1.5 text-sm font-medium text-[#5B564E] hover:text-[#8B1E3F]
                disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm.open && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] px-4"
          onClick={() => setDeleteConfirm({ open: false, id: null, name: "" })}
        >
          <div
            className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-[#2A2420]">Delete product?</h3>
            <p className="text-sm text-[#8C8577] mt-2">
              This will permanently remove{" "}
              <span className="font-medium text-[#2A2420]">{deleteConfirm.name}</span> from your catalog.
              This can't be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteConfirm({ open: false, id: null, name: "" })}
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

      {/* Product modals */}
      {isCreateProductModalOpened && (
        <CreateProductModal onClose={() => dispatch(toggleCreateProductModal())} />
      )}
      {isUpdateProductModalOpened && (
        <UpdateProductModal
          product={selectedProduct}
          onClose={() => dispatch(toggleUpdateProductModal())}
        />
      )}
      {isViewProductModalOpened && (
        <ViewProductModal
          product={selectedProduct}
          onClose={() => dispatch(toggleViewProductModal())}
        />
      )}
    </main>
  );
};

export default Products;