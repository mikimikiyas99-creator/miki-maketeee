import { useState } from "react";
import { Star, Trash2, MessageCircle, Phone, PhoneCall, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: any;
  product: Product;
  isOpen: boolean;
  onToggle: () => void;
  onAddToCart: (product: Product) => void;
  onDeleteProduct?: (id: string | number) => void;
  onCheckAvailability: (product: Product) => void;
}

export default function ProductCard({
  product,
  isOpen,
  onToggle,
  onAddToCart,
  onDeleteProduct,
  onCheckAvailability,
}: ProductCardProps) {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);
  const [isDialExpanded, setIsDialExpanded] = useState(false);

  const imagesList = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];

  const phoneNumber = product.phone || "+251911445566";

  return (
    <motion.div
      layout
      transition={{ layout: { type: "spring", stiffness: 350, damping: 30 } }}
      className={`relative flex flex-col bg-white hover:bg-slate-50/50 border rounded-3xl overflow-hidden shadow-xs transition-all duration-300 ${
        isOpen ? "border-emerald-500 shadow-sm ring-1 ring-emerald-500/10" : "border-slate-200/80 hover:border-slate-300"
      }`}
    >
      {/* Upper info absolute badge */}
      {product.isCustom && (
        <span className="absolute top-3 left-3 z-10 bg-emerald-600/90 backdrop-blur-md text-[9px] font-bold text-white px-2 py-0.5 rounded-full shadow-sm">
          My Listing
        </span>
      )}

      {/* Delete trigger for Custom/User created listings */}
      {product.isCustom && onDeleteProduct && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteProduct(product.id);
          }}
          className="absolute top-3 right-3 z-10 p-1.5 bg-rose-500 hover:bg-rose-650 backdrop-blur-md rounded-full text-white shadow-md active:scale-95 transition"
          title="Delete listing"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      )}

      {/* Card Image Area with slider/carousel capability */}
      <div 
        className={`relative group/img cursor-pointer w-full overflow-hidden select-none transition-all duration-300 ${
          isOpen ? "h-80 sm:h-[380px] md:h-[420px]" : "h-48 sm:h-52 md:h-56"
        }`} 
        onClick={onToggle}
      >
        <img
          src={imagesList[currentPhotoIdx]}
          alt={`${product.title} - Photo ${currentPhotoIdx + 1}`}
          className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
        
        {/* Image index badge */}
        {imagesList.length > 1 && (
          <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-xs text-[9px] font-bold text-white px-2 py-0.5 rounded-full select-none shadow-sm">
            {currentPhotoIdx + 1} / {imagesList.length}
          </span>
        )}

        {/* Carousel slide controls */}
        {imagesList.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentPhotoIdx((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
              }}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-black/85 text-white rounded-full transition-all duration-200 active:scale-90 shadow-md backdrop-blur-xs cursor-pointer z-10"
              title="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentPhotoIdx((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-black/85 text-white rounded-full transition-all duration-200 active:scale-90 shadow-md backdrop-blur-xs cursor-pointer z-10"
              title="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination dots indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-xs z-10">
              {imagesList.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    idx === currentPhotoIdx ? "bg-white w-3" : "bg-white/45"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Rating overlay badge */}
        <div className="absolute bottom-3 right-3 bg-slate-900/95 backdrop-blur-md px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
          <span className="text-[9px] font-bold text-white">
            {product.rating || "5.0"}
          </span>
        </div>
      </div>

      {/* Core card metadata */}
      <div className="p-3.5 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-1 cursor-pointer" onClick={onToggle}>
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wide leading-none block mb-1">
              {product.category}
            </span>
            <h3 className="font-bold text-slate-800 text-xs md:text-sm line-clamp-1 leading-tight group-hover:text-emerald-600">
              {product.title}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-emerald-600 font-extrabold text-xs md:text-sm whitespace-nowrap leading-none mt-0.5">
              {product.price}
            </p>
          </div>
        </div>

        {/* Status Line */}
        <div className="flex items-center gap-1.5 mt-2.5 cursor-pointer" onClick={onToggle}>
          {product.status === "New" ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 tracking-wider">
              <Sparkles className="w-2.5 h-2.5 text-emerald-600 animate-pulse" />
              New
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-100 tracking-wider">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              Used
            </span>
          )}
        </div>

        {/* Collapsible Action Area */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-[500px] opacity-100 mt-3 pt-3 border-t border-slate-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          {isOpen && (
            <div className="space-y-3 font-sans">
              {/* Image thumbnails for expanded gallery */}
              {imagesList.length > 1 && (
                <div className="flex flex-col gap-1.5 bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wide block">
                    Product Gallery ({imagesList.length} photos)
                  </span>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {imagesList.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentPhotoIdx(idx);
                        }}
                        className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all duration-200 cursor-pointer active:scale-95 ${
                          idx === currentPhotoIdx 
                            ? "border-emerald-600 ring-2 ring-emerald-500/10 shadow-sm" 
                            : "border-slate-200 hover:border-slate-350"
                        }`}
                      >
                        <img src={img} alt={`thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Product description */}
              <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
                {product.description}
              </p>

              {/* Specification tags */}
              {Object.keys(product.specs).length > 0 && (
                <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl">
                  <span className="text-[9px] font-bold uppercase text-slate-400 tracking-wide block mb-1.5">
                    Specifications
                  </span>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-[10px] min-w-0">
                        <span className="text-slate-400 capitalize truncate mr-1">
                          {key}
                        </span>
                        <span className="text-slate-700 font-medium truncate text-right">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action grid lines */}
              <div className="grid grid-cols-1 gap-2 pt-1 font-semibold block">
                <button
                  onClick={() => onCheckAvailability(product)}
                  className="w-full py-2 px-3 rounded-xl text-[11px] transition duration-200 active:scale-95 flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-105 text-emerald-700 hover:text-emerald-800 border border-emerald-250 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Inquire on Telegram
                </button>

                {/* Customizable white-themed Dial button that expands when clicked */}
                <div className="relative overflow-hidden rounded-xl">
                  <motion.div
                    layout
                    className="origin-center"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  >
                    {!isDialExpanded ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsDialExpanded(true);
                        }}
                        className="w-full py-2.5 px-3 rounded-xl text-[11px] font-extrabold bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md border border-slate-200"
                      >
                        <Phone className="w-3.5 h-3.5 stroke-[2.5px] text-emerald-600 animate-pulse" />
                        <span>Contact Seller (Dial)</span>
                      </button>
                    ) : (
                      <div className="flex flex-col gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                        {/* Expanded white button that links to the tel: dialer */}
                        <a
                          href={`tel:${phoneNumber}`}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="w-full py-2.5 px-3 rounded-xl text-[11px] font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg outline-none"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-white animate-bounce" />
                          <span>Dial: {phoneNumber}</span>
                        </a>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsDialExpanded(false);
                          }}
                          className="text-[9px] text-slate-500 hover:text-slate-800 transition py-1 text-center cursor-pointer"
                        >
                          Minimize Contact
                        </button>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
