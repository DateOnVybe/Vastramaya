import { Plus, X } from "lucide-react";

const CareEditor = ({ care, onChange }) => {
  const lines = care || [];

  const updateLine = (index, value) => {
    onChange(lines.map((line, i) => (i === index ? value : line)));
  };

  const addLine = () => {
    onChange([...lines, ""]);
  };

  const removeLine = (index) => {
    onChange(lines.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-xs font-medium text-[#5B564E] mb-1.5">Care Instructions</label>
      <div className="space-y-2">
        {lines.map((line, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={line}
              onChange={(e) => updateLine(i, e.target.value)}
              placeholder="e.g. Dry clean only"
              className="flex-1 rounded-lg border border-[#E7DFD1] bg-white px-3 py-2 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
            <button
              type="button"
              onClick={() => removeLine(i)}
              className="text-[#A79E8E] hover:text-[#8B1E3F] transition shrink-0"
              aria-label="Remove care instruction"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addLine}
        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B1E3F] hover:underline"
      >
        <Plus size={13} /> Add care instruction
      </button>
    </div>
  );
};

export default CareEditor;