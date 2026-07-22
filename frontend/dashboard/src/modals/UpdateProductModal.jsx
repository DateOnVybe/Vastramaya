import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, LoaderCircle, ImagePlus, Trash2 } from "lucide-react";
import { toggleUpdateProductModal } from "../store/slices/extraSlice";
import { updateProduct } from "../store/slices/productsSlice";
import SpecificationsEditor from "./SpecificationsEditor";
import CareEditor from "./CareEditor";

const inputClasses =
  "w-full rounded-lg border border-[#E7DFD1] bg-white px-3.5 py-2.5 text-sm text-[#2A2420] " +
  "placeholder:text-[#A79E8E] outline-none transition " +
  "focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15";
const labelClasses = "block text-xs font-medium text-[#5B564E] mb-1.5";

const CATEGORY_OPTIONS = [
  "Silk Sarees",
  "Cotton Sarees",
  "Banarasi Sarees",
  "Kanjivaram Sarees",
  "Chiffon Sarees",
  "Georgette Sarees",
  "Linen Sarees",
  "Organza Sarees",
  "Designer Sarees",
  "Bridal Sarees",
  "Party Wear Sarees",
  "Casual Sarees",
  "Printed Sarees",
  "Handloom Sarees",
  "Embroidered Sarees",
  "Lehenga Sarees",
  "Half & Half Sarees",
  "Bandhani Sarees",
  "Paithani Sarees",
  "Tant Sarees",
  "Net Sarees",
  "Khadi Sarees",
];

const UpdateProductModal = ({ selectedProduct }) => {
  const { loading } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    specifications: [],
    care: [],
  });

  useEffect(() => {
    if (selectedProduct) {
      setFormData({
        name: selectedProduct.name || "",
        description: selectedProduct.description || "",
        price: selectedProduct.price || "",
        category: selectedProduct.category || "",
        stock: selectedProduct.stock || "",
        specifications: selectedProduct.specifications || [],
        care: selectedProduct.care || [],
      });
    }
  }, [selectedProduct]);

  const close = () => dispatch(toggleUpdateProductModal());

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name: formData.name,
      description: formData.description,
      price: formData.price,
      category: formData.category,
      stock: formData.stock,
      specifications: formData.specifications,
      care: formData.care,
    };console.log("Selected Product:", selectedProduct);
console.log("Product ID:", selectedProduct?.id);
console.log("DATA SENT:", data);
console.log("SPECIFICATIONS:", data.specifications);
console.log("CARE:", data.care);


   dispatch(updateProduct(data, selectedProduct.id));
  };

  if (!selectedProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex justify-center items-center p-4"
      onClick={close}
    >
      <div
        className="bg-[#FBF8F3] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-7 relative shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-5 right-5 text-[#5B564E] hover:text-[#8B1E3F] transition"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2
          className="text-2xl text-[#2A2420] mb-1"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Update Product
        </h2>
        <p className="text-xs text-[#8C8577] mb-6">{selectedProduct.name}</p>

        {selectedProduct.images?.[0]?.url && (
          <div className="flex gap-2 mb-6">
            {selectedProduct.images.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt=""
                className="w-16 h-16 rounded-lg object-cover border border-[#EFE8DA]"
              />
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClasses}>Product name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Category</label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className={inputClasses}
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClasses}>Price (₹)</label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Stock quantity</label>
              <input
                type="number"
                required
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label className={labelClasses}>Description</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* Specifications */}
          <SpecificationsEditor
            specifications={formData.specifications}
            onChange={(specifications) => setFormData({ ...formData, specifications })}
          />

          {/* Care instructions */}
          <CareEditor
            care={formData.care}
            onChange={(care) => setFormData({ ...formData, care })}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#8B1E3F]
              hover:bg-[#6E1731] text-white text-sm font-medium py-3 transition
              disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Updating…
              </>
            ) : (
              "Update Product"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProductModal;