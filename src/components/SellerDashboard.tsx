import { Sparkles, Plus, RefreshCw, BarChart2, Eye, CircleDollarSign, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import { Product } from "../types";
import { formatPrice } from "../data";

interface SellerDashboardProps {
  products: Product[];
  onToggleStatus: (id: string | number) => void;
  onDeleteProduct: (id: string | number) => void;
  onResetDefaults: () => void;
  onOpenAddModal: () => void;
}

export default function SellerDashboard({
  products,
  onToggleStatus,
  onDeleteProduct,
  onResetDefaults,
  onOpenAddModal,
}: SellerDashboardProps) {
  const totalProducts = products.length;
  const newCount = products.filter((p) => p.status === "New").length;
  const usedCount = products.filter((p) => p.status === "Used").length;
  const customCount = products.filter((p) => p.isCustom).length;

  // Let's compute a mock aggregate inventory value
  const totalInventoryValue = products.reduce((acc, p) => {
    const rawMatch = p.price.match(/(\d+)/);
    const amount = rawMatch ? parseInt(rawMatch[0], 10) : 0;
    return acc + amount;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Dynamic Summary Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Metric 1 */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-start text-emerald-600">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
              Total Catalog
            </span>
            <BarChart2 className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-xl font-extrabold text-slate-800">{totalProducts}</span>
            <span className="text-[9px] text-slate-400">items</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-start text-emerald-600">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
              New / Used
            </span>
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-1 mt-1.5">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-lg border border-emerald-100">{newCount} New</span>
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded-lg border border-slate-200 ml-1">{usedCount} Used</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-start text-teal-600">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
              My Listings
            </span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-xl font-extrabold text-slate-800">{customCount}</span>
            <span className="text-[9px] text-teal-600 font-semibold">custom</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-start text-emerald-600">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
              Book Value
            </span>
            <CircleDollarSign className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-lg font-extrabold text-slate-800 truncate max-w-full">
              {formatPrice(totalInventoryValue)}
            </span>
          </div>
        </div>
      </div>

      {/* Seller Administration Console */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 gap-3 bg-slate-50 border-b border-slate-200">
          <div>
            <h3 className="text-xs font-bold text-slate-800">Catalog Management</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Toggle live product condition state or delete custom items</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onResetDefaults}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 border border-slate-200 rounded-xl transition"
            >
              <RefreshCw className="w-3 h-3 text-slate-400" /> Revert Defaults
            </button>
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-[10px] font-bold text-white rounded-xl hover:shadow-md transition active:scale-95 cursor-pointer"
            >
              <Plus className="w-3 h-3 font-semibold" /> Add Product
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
          {products.map((p) => (
            <div key={p.id} className="flex justify-between items-center p-3.5 hover:bg-slate-50/50 transition">
              <div className="flex items-center gap-3 min-w-0">
                <img src={p.image} alt={p.title} className="w-10 h-10 rounded-xl object-cover flex-shrink-0 border border-slate-100" />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate max-w-[150px] sm:max-w-[260px]">
                    {p.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-emerald-600 font-extrabold">{p.price}</span>
                    <span className="text-[9px] text-slate-300">•</span>
                    <span className="text-[9px] text-slate-400">{p.category}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Instant toggle of product condition status */}
                <button
                  onClick={() => onToggleStatus(p.id)}
                  className="flex items-center gap-1 hover:opacity-85 active:scale-95 transition"
                  title="Toggle condition status"
                >
                  {p.status === "New" ? (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">
                      <span>New</span>
                      <ToggleRight className="w-4 h-4 text-emerald-600" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-lg">
                      <span>Used</span>
                      <ToggleLeft className="w-4 h-4 text-amber-500" />
                    </div>
                  )}
                </button>

                {/* Only custom added items are deletable safely to preserve original structure */}
                {p.isCustom ? (
                  <button
                    onClick={() => onDeleteProduct(p.id)}
                    className="p-1.5 text-rose-500 hover:text-rose-650 hover:bg-rose-50 rounded-lg transition"
                    title="Remove custom listing"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="w-7 h-7" /> // Spacer
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
