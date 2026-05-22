import React, { useState } from "react";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle, MapPin, Phone, User, Send } from "lucide-react";
import { CartItem, OrderDetails } from "../types";
import { parsePrice, formatPrice } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateCart: (productId: string | number, quantity: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateCart,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [shippingInfo, setShippingInfo] = useState<OrderDetails>({
    fullName: "",
    phone: "",
    telegramUsername: "",
    deliveryAddress: "",
    notes: "",
  });

  const subtotal = cartItems.reduce(
    (acc, item) => acc + parsePrice(item.product.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.deliveryAddress) {
      alert("Please fill in all required fields!");
      return;
    }
    // Set checkout to success screen
    setStep("success");
  };

  const handleDone = () => {
    onClearCart();
    setStep("cart");
    onClose();
  };

  // Generate a mock telegram string or whatsapp text that fits beautifully
  const getOrderSummaryText = () => {
    const itemsText = cartItems
      .map((item) => `• ${item.product.title} (x${item.quantity}) - ${item.product.price}`)
      .join("\n");
    return `Hello! I'd like to place an order on Miki Market:\n\n${itemsText}\n\n*Total Amount:* ${formatPrice(subtotal)}\n\n*Buyer Info:*\n- Name: ${shippingInfo.fullName}\n- Phone: ${shippingInfo.phone}${shippingInfo.telegramUsername ? `\n- TG: @${shippingInfo.telegramUsername}` : ""}\n- Address: ${shippingInfo.deliveryAddress}${shippingInfo.notes ? `\n- Notes: ${shippingInfo.notes}` : ""}`;
  };

  const handleShareOrder = () => {
    const text = encodeURIComponent(getOrderSummaryText());
    if (shippingInfo.telegramUsername) {
      window.open(`https://t.me/share/url?url=${text}`, "_blank");
    } else {
      window.open(`https://wa.me/?text=${text}`, "_blank");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="relative w-full max-w-md bg-slate-900 h-full shadow-2xl flex flex-col z-10 border-l border-slate-800"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                {step !== "cart" && step !== "success" && (
                  <button
                    onClick={() => setStep("cart")}
                    className="p-1.5 hover:bg-slate-800 rounded-full transition text-slate-400 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <ShoppingBag className="w-5 h-5 text-blue-400" />
                <h2 className="font-bold text-base text-white">
                  {step === "cart" && "Shopping Cart"}
                  {step === "checkout" && "Checkout"}
                  {step === "success" && "Success!"}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-full transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step: Cart Items View */}
            {step === "cart" && (
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500 mb-4 border border-slate-800">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <h3 className="text-white font-semibold text-sm">Your cart is empty</h3>
                    <p className="text-slate-500 text-xs mt-1 max-w-[200px]">
                      Add items from the marketplace to get started.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-5 px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white rounded-xl text-xs font-semibold hover:shadow-lg active:scale-95 transition"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">{totalItems} item(s) in Cart</span>
                      <button
                        onClick={onClearCart}
                        className="flex items-center gap-1 text-[11px] font-semibold text-rose-400 hover:text-rose-300 transition"
                      >
                        <Trash2 className="w-3 h-3" /> Clear All
                      </button>
                    </div>

                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex gap-3 bg-slate-800/40 border border-slate-800/80 p-3 rounded-2xl"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="w-16 h-16 rounded-xl object-cover"
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-white truncate">
                              {item.product.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-none">
                              {item.product.category}
                            </p>
                            <p className="text-sky-400 font-bold text-xs mt-1.5">
                              {item.product.price}
                            </p>
                          </div>

                          <div className="flex flex-col justify-between items-end">
                            <button
                              onClick={() => onUpdateCart(item.product.id, 0)}
                              className="text-slate-500 hover:text-rose-400 p-0.5"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-0.5 rounded-lg">
                              <button
                                onClick={() =>
                                  onUpdateCart(item.product.id, Math.max(1, item.quantity - 1))
                                }
                                className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="text-xs font-bold text-white px-1">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateCart(item.product.id, item.quantity + 1)}
                                className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {step === "cart" && cartItems.length > 0 && (
              <div className="p-5 border-t border-slate-800 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Delivery fee</span>
                    <span className="text-emerald-400">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800/50">
                    <span>Total Amount</span>
                    <span className="text-blue-400">{formatPrice(subtotal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setStep("checkout")}
                  className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 px-4 rounded-xl text-xs active:scale-95 hover:shadow-lg transition-all"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

            {/* Step: Checkout Form View */}
            {step === "checkout" && (
              <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {/* Summary card */}
                  <div className="bg-slate-950/60 border border-slate-800/60 p-3.5 rounded-2xl">
                    <h3 className="text-xs font-semibold text-slate-400 mb-2">Order Summary</h3>
                    <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-[11px]">
                          <span className="text-slate-300 truncate max-w-[180px]">
                            {item.product.title} <span className="text-slate-500">x{item.quantity}</span>
                          </span>
                          <span className="text-slate-400">
                            {formatPrice(parsePrice(item.product.price) * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-800/80 mt-2.5 pt-2 flex justify-between text-xs font-bold text-white">
                      <span>Total</span>
                      <span className="text-blue-400">{formatPrice(subtotal)}</span>
                    </div>
                  </div>

                  <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                    Buyer Information
                  </h3>

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                      <User className="w-3.5 h-3.5 text-blue-400" /> Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Mikiyas"
                      value={shippingInfo.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                      <Phone className="w-3.5 h-3.5 text-blue-400" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +251 912 345678"
                      value={shippingInfo.phone}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* TG username field */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                      Telegram Username <span className="text-[10px] text-slate-600">(Optional)</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-500">@</span>
                      <input
                        type="text"
                        name="telegramUsername"
                        placeholder="username"
                        value={shippingInfo.telegramUsername}
                        onChange={handleInputChange}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-8 pr-3.5 py-2.5 text-xs text-white focus:outline-none transition-all placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" /> Delivery Address *
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress"
                      required
                      placeholder="e.g. Bole, Addis Ababa"
                      value={shippingInfo.deliveryAddress}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* Note block */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold text-slate-400">
                      Special delivery notes / preferences
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="e.g. Call before coming"
                      value={shippingInfo.notes}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none transition-all placeholder:text-slate-600 resize-none"
                    />
                  </div>
                </div>

                <div className="p-5 border-t border-slate-800 bg-slate-900/40">
                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs active:scale-95 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Place Order & Send
                  </button>
                </div>
              </form>
            )}

            {/* Step: Success Screen */}
            {step === "success" && (
              <div className="flex-1 flex flex-col justify-center items-center p-6 text-center">
                <div className="relative mb-6">
                  {/* Pulse effect */}
                  <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl scale-125 select-none" />
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                </div>

                <h3 className="text-white font-bold text-base">Order Placed Successfully!</h3>
                <p className="text-slate-400 text-xs mt-2 max-w-[280px] leading-relaxed">
                  Your order is prepared. You can share this details string directly to Telegram or WhatsApp
                  to instantly coordinate delivery with the seller!
                </p>

                {/* Receipt string preview */}
                <div className="w-full bg-slate-950/60 font-mono text-[9px] text-slate-400 text-left p-3.5 rounded-xl border border-slate-800/80 my-5 overflow-y-auto max-h-40 leading-relaxed whitespace-pre-wrap select-all">
                  {getOrderSummaryText()}
                </div>

                <div className="w-full space-y-2.5">
                  <button
                    onClick={handleShareOrder}
                    className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Share with Seller (Fast)
                  </button>

                  <button
                    onClick={handleDone}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 rounded-xl text-xs active:scale-95 transition-all"
                  >
                    Done & Return Home
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
