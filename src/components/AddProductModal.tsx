import React, { useState } from "react";
import { X, Plus, Trash2, Sparkles, Image as ImageIcon } from "lucide-react";
import { Product } from "../types";
import { CATEGORIES } from "../data";

interface AddProductModalProps {
  onClose: () => void;
  onAdd: (product: Product) => void;
}

const PRESET_IMAGES = [
  { name: "Electronics", url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800" },
  { name: "Smartphone", url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" },
  { name: "Laptop", url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800" },
  { name: "Sneakers", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800" },
  { name: "Headphones", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800" },
  { name: "Smartwatch", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800" },
];

export default function AddProductModal({ onClose, onAdd }: AddProductModalProps) {
  const [title, setTitle] = useState("");
  const [priceNum, setPriceNum] = useState("");
  const [category, setCategory] = useState("Phones");
  const [status, setStatus] = useState<"New" | "Used">("New");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [showCustomImageInput, setShowCustomImageInput] = useState(false);
  const [specs, setSpecs] = useState<{ key: string; val: string }[]>([
    { key: "Brand", val: "" },
    { key: "Model", val: "" },
  ]);
  const [phone, setPhone] = useState("");
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);

  const handleAddSpec = () => {
    setSpecs([...specs, { key: "", val: "" }]);
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index: number, field: "key" | "val", value: string) => {
    const updated = [...specs];
    updated[index][field] = value;
    setSpecs(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !priceNum.trim() || isNaN(Number(priceNum))) {
      return;
    }

    // Convert specs array to Record
    const specsRecord: Record<string, string> = {};
    specs.forEach((s) => {
      if (s.key.trim() && s.val.trim()) {
        specsRecord[s.key.trim()] = s.val.trim();
      }
    });

    const finalImage = showCustomImageInput && customImageUrl.trim() ? customImageUrl : image;
    const finalImagesList = [finalImage, ...additionalImages.filter((img) => img.trim() !== "")];

    const newProduct: Product = {
      id: "custom-" + Date.now(),
      title: title.trim(),
      price: `${priceNum.trim()} ETB`,
      category,
      status,
      description: description.trim() || "No description provided for this product.",
      specs: specsRecord,
      image: finalImage,
      images: finalImagesList,
      phone: phone.trim() || "+251911445566",
      rating: 5.0,
      reviewsCount: 1,
      isCustom: true,
    };

    onAdd(newProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white border border-slate-200 w-full max-w-md p-6 rounded-3xl z-10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-none">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 animate-pulse" />
            <h2 className="font-bold text-lg text-slate-800 font-sans">Add New Product</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-50 text-slate-400 rounded-full hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto pr-1 space-y-4 my-4 flex-1">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
              Product Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sony WH-1000XM4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all cursor-pointer text-slate-700"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                Price (ETB) *
              </label>
              <input
                type="number"
                required
                min="0"
                placeholder="e.g. 1500"
                value={priceNum}
                onChange={(e) => setPriceNum(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Product Condition Selection Toggle */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
              Product Status (Condition) *
            </label>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setStatus("New")}
                className={`flex-1 py-2 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 ${
                  status === "New"
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700 font-extrabold shadow-xs"
                    : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${status === "New" ? "text-emerald-600 animate-spin" : "text-slate-400"}`} />
                Sparkling New
              </button>
              <button
                type="button"
                onClick={() => setStatus("Used")}
                className={`flex-1 py-2 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 ${
                  status === "Used"
                    ? "bg-amber-50 border-amber-500 text-amber-700 font-extrabold shadow-xs"
                    : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${status === "Used" ? "bg-amber-500 animate-ping" : "bg-slate-350"}`} />
                Gently Used
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Tell buyers about your product's condition, features, etc..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400 resize-none"
            />
          </div>

          {/* Contact Phone Number */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
              Contact Phone Number (Ethiopia / Dial)
            </label>
            <input
              type="tel"
              placeholder="e.g. +251 911 44 5566"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Image Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
              Product Image
            </label>

            {!showCustomImageInput ? (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setImage(img.url)}
                      className={`relative aspect-video rounded-xl overflow-hidden border-2 transition ${
                        image === img.url
                          ? "border-emerald-600 scale-95"
                          : "border-slate-200 hover:border-slate-350"
                      }`}
                    >
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-slate-900/90 text-[9px] text-center text-white py-0.5 font-semibold truncate">
                        {img.name}
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowCustomImageInput(true)}
                  className="flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-700 font-bold transition cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Use custom image URL instead
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none transition-all placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomImageInput(false);
                    setImage(PRESET_IMAGES[0].url);
                  }}
                  className="text-xs text-slate-505 hover:text-slate-800 transition font-medium cursor-pointer"
                >
                  ← Back to preset images
                </button>
              </div>
            )}
          </div>

          {/* Additional Photos for Slider (Seller can add 2 and more photo for one product) */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-slate-200/80">
              <div className="min-w-0">
                <label className="block text-xs font-semibold uppercase text-slate-400 pl-1">
                  Additional Photos
                </label>
                <span className="text-[9px] text-slate-400 pl-1 block leading-tight">Add 2 or more photos!</span>
              </div>
              <button
                type="button"
                onClick={() => setAdditionalImages([...additionalImages, ""])}
                className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:text-emerald-810 bg-white hover:bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg shadow-2xs transition cursor-pointer animate-none"
              >
                <Plus className="w-2.5 h-2.5" /> Add URL
              </button>
            </div>

            {/* Quick Preset click suggestions to effortlessly populate slider with premium imagery */}
            <div className="bg-slate-50 border border-slate-200/40 p-2.5 rounded-xl space-y-1.5">
              <span className="text-[9px] font-bold uppercase text-slate-400 block">
                ⭐ Or Click to Quick-Add Premium Photos:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_IMAGES.map((img) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => {
                      // Avoid repeats, just append to list
                      setAdditionalImages([...additionalImages, img.url]);
                    }}
                    className="px-2 py-1 bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 rounded-lg text-[9px] font-bold border border-slate-200 hover:border-emerald-200 transition active:scale-95 cursor-pointer shadow-3xs"
                  >
                    + {img.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
              {additionalImages.length === 0 && (
                <p className="text-[10px] text-slate-400 italic text-center py-2">
                  No additional photos loaded. Use custom URLs or click above presets to add!
                </p>
              )}
              {additionalImages.map((imgUrl, idx) => (
                <div key={idx} className="flex gap-2 items-center bg-white p-1 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold pl-1.5 select-none font-mono">
                    #{idx + 1}
                  </span>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={imgUrl}
                    onChange={(e) => {
                      const updated = [...additionalImages];
                      updated[idx] = e.target.value;
                      setAdditionalImages(updated);
                    }}
                    className="flex-1 bg-transparent border-none text-xs text-slate-800 focus:outline-none placeholder:text-slate-400 font-sans"
                  />
                  {imgUrl.trim() && (
                    <img 
                      src={imgUrl} 
                      alt="Preview" 
                      className="w-7 h-7 object-cover rounded-md border border-slate-100" 
                      onError={(e) => {
                        // fallback if error inside react preview
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setAdditionalImages(additionalImages.filter((_, i) => i !== idx))}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded-md transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold uppercase text-slate-400">
                Specifications
              </label>
              <button
                type="button"
                onClick={handleAddSpec}
                className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 bg-white hover:bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg shadow-2xs transition font-sans cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Spec
              </button>
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
              {specs.length === 0 && (
                <div className="text-[11px] text-slate-400 text-center py-4">
                  No custom specifications added
                </div>
              )}
              {specs.map((spec, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <input
                    type="text"
                    required
                    placeholder="Key (e.g. RAM)"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(idx, "key", e.target.value)}
                    className="w-1/2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Val (e.g. 16GB)"
                    value={spec.val}
                    onChange={(e) => handleSpecChange(idx, "val", e.target.value)}
                    className="w-1/2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(idx)}
                    className="p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </form>

        <div className="flex gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2.5 rounded-xl text-xs active:scale-95 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="w-2/3 bg-emerald-600 hover:bg-emerald-500 hover:shadow-md text-white font-bold py-2.5 rounded-xl text-xs active:scale-95 transition cursor-pointer"
          >
            Create Product
          </button>
        </div>
      </div>
    </div>
  );
}
