import { Plus, X } from "lucide-react";

const SpecificationsEditor = ({ specifications, onChange }) => {
  const specs = specifications || [];

  const updateSpec = (index, field, value) => {
    const next = specs.map((spec, i) => (i === index ? { ...spec, [field]: value } : spec));
    onChange(next);
  };

  const addSpec = () => {
    onChange([...specs, { label: "", value: "" }]);
  };

  const removeSpec = (index) => {
    onChange(specs.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-xs font-medium text-[#5B564E] mb-1.5">Specifications</label>
      <div className="space-y-2">
        {specs.map((spec, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={spec.label}
              onChange={(e) => updateSpec(i, "label", e.target.value)}
              placeholder="Label (e.g. Fabric)"
              className="w-1/3 rounded-lg border border-[#E7DFD1] bg-white px-3 py-2 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
            <input
              type="text"
              value={spec.value}
              onChange={(e) => updateSpec(i, "value", e.target.value)}
              placeholder="Value (e.g. Pure Silk)"
              className="flex-1 rounded-lg border border-[#E7DFD1] bg-white px-3 py-2 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
            <button
              type="button"
              onClick={() => removeSpec(i)}
              className="text-[#A79E8E] hover:text-[#8B1E3F] transition shrink-0"
              aria-label="Remove specification"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addSpec}
        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B1E3F] hover:underline"
      >
        <Plus size={13} /> Add specification
      </button>
    </div>
  );
};

export default SpecificationsEditor;