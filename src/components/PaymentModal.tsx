import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  CreditCard,
  Lock,
  CheckCircle2,
  ShieldCheck,
  DollarSign,
  ArrowRight,
  Receipt,
  Download,
  Building,
  Sparkles,
  Briefcase
} from "lucide-react";

export interface PaymentItem {
  id: string;
  type: "research_paper" | "academic_writer" | "data_analyst" | "consultation" | "dataset";
  title: string;
  providerName: string;
  price: number;
  description?: string;
  deliverables?: string[];
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: PaymentItem | null;
  onPaymentSuccess: (item: PaymentItem, transactionId: string) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  item,
  onPaymentSuccess
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "googlepay" | "paypal" | "wallet">("card");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvv, setCvv] = useState("888");
  const [cardHolder, setCardHolder] = useState("Dr. Scholar User");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [transactionId, setTransactionId] = useState("");

  if (!isOpen || !item) return null;

  const platformFee = Math.round(item.price * 0.05 * 100) / 100;
  const grandTotal = Math.round((item.price + platformFee) * 100) / 100;

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const txId = `TXN-STR-${Math.floor(100000 + Math.random() * 900000)}`;
      setTransactionId(txId);
      setIsProcessing(false);
      setIsCompleted(true);
      onPaymentSuccess(item, txId);
    }, 1200);
  };

  const handleResetAndClose = () => {
    setIsCompleted(false);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-xl bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-3xl p-6 sm:p-8 shadow-2xl text-white relative overflow-hidden"
      >
        {/* Header Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#0B1F3A] hover:bg-[#13325B] text-[#B8BEC7] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div>
            {/* Modal Title */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  256-BIT ESCROW PROTECTED CHECKOUT
                </span>
              </div>
              <h2 className="text-2xl font-black font-display text-white">
                {item.type === "academic_writer"
                  ? "Hire Academic Writer"
                  : item.type === "data_analyst"
                  ? "Hire Data Analyst & Statistician"
                  : item.type === "consultation"
                  ? "Book Expert Advisory Session"
                  : "Purchase Research Work"}
              </h2>
              <p className="text-xs text-[#B8BEC7] mt-1">
                Funds are held safely in Sterling Escrow until project deliverables or paper access is confirmed.
              </p>
            </div>

            {/* Order Item Summary Box */}
            <div className="p-4 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] mb-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#38BDF8] uppercase font-bold flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{item.type.replace("_", " ").toUpperCase()}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white line-clamp-2">{item.title}</h3>
                  <p className="text-xs text-[#B8BEC7]">
                    Provided by: <span className="text-white font-medium">{item.providerName}</span>
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-black font-display text-emerald-400">${item.price.toFixed(2)}</div>
                  <span className="text-[10px] text-[#B8BEC7] font-mono">USD</span>
                </div>
              </div>

              {item.deliverables && item.deliverables.length > 0 && (
                <div className="pt-2 border-t border-[rgba(184,190,199,0.15)] space-y-1">
                  <span className="text-[10px] font-mono font-bold text-[#B8BEC7] uppercase">Included Deliverables:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-300">
                    {item.deliverables.map((d, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#B8BEC7] mb-2">Select Payment Method</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === "card"
                        ? "bg-[#0047AB] border-[#38BDF8] text-white shadow-md glow-cobalt"
                        : "bg-[#0B1F3A] border-[rgba(184,190,199,0.2)] text-[#B8BEC7] hover:bg-[#13325B]"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("googlepay")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === "googlepay"
                        ? "bg-[#0047AB] border-[#38BDF8] text-white shadow-md glow-cobalt"
                        : "bg-[#0B1F3A] border-[rgba(184,190,199,0.2)] text-[#B8BEC7] hover:bg-[#13325B]"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white text-black font-extrabold text-[9px] flex items-center justify-center">G</div>
                    <span>Google Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("paypal")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === "paypal"
                        ? "bg-[#0047AB] border-[#38BDF8] text-white shadow-md glow-cobalt"
                        : "bg-[#0B1F3A] border-[rgba(184,190,199,0.2)] text-[#B8BEC7] hover:bg-[#13325B]"
                    }`}
                  >
                    <span className="font-extrabold text-[#38BDF8] text-xs">P</span>
                    <span>PayPal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      paymentMethod === "wallet"
                        ? "bg-[#0047AB] border-[#38BDF8] text-white shadow-md glow-cobalt"
                        : "bg-[#0B1F3A] border-[rgba(184,190,199,0.2)] text-[#B8BEC7] hover:bg-[#13325B]"
                    }`}
                  >
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <span>Wallet</span>
                  </button>
                </div>
              </div>

              {/* Payment Details Form */}
              <form onSubmit={handleProcessPayment} className="space-y-3">
                {paymentMethod === "card" && (
                  <>
                    <div>
                      <label className="block text-[11px] font-bold text-[#B8BEC7] mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#0047AB]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#B8BEC7] mb-1">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-[#B8BEC7]" />
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#B8BEC7] mb-1">Expiry Date</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#B8BEC7] mb-1">CVV Security</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-2.5 w-3.5 h-3.5 text-[#B8BEC7]" />
                          <input
                            type="password"
                            required
                            maxLength={4}
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-8 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#0047AB]"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {paymentMethod === "googlepay" && (
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] text-center space-y-2">
                    <p className="text-xs text-[#B8BEC7]">
                      1-Tap Google Pay express checkout linked to your Gmail account.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs">
                      <span>Pay with Google Pay</span>
                    </div>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] text-center space-y-2">
                    <p className="text-xs text-[#B8BEC7]">
                      Redirecting to PayPal secure authorization gateway.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0070BA] text-white font-bold text-xs">
                      <span>PayPal Express Checkout</span>
                    </div>
                  </div>
                )}

                {paymentMethod === "wallet" && (
                  <div className="p-4 rounded-xl bg-[#0B1F3A] border border-emerald-500/30 text-center space-y-2">
                    <div className="text-xs text-emerald-400 font-bold">Sterling Scholar Wallet Active Balance</div>
                    <div className="text-2xl font-black font-display text-white">$450.00 USD</div>
                    <p className="text-[11px] text-[#B8BEC7]">Sufficient balance to authorize instant payment.</p>
                  </div>
                )}

                {/* Price Breakdown */}
                <div className="pt-3 border-t border-[rgba(184,190,199,0.2)] space-y-1.5 text-xs text-[#B8BEC7]">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="text-white font-medium">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sterling Platform Escrow Fee (5%):</span>
                    <span className="text-white font-medium">${platformFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-1 border-t border-[rgba(184,190,199,0.15)]">
                    <span>Total Amount:</span>
                    <span className="text-emerald-400 font-extrabold">${grandTotal.toFixed(2)} USD</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-4 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Encrypting & Authorizing Escrow...</span>
                    </div>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Authorize Payment (${grandTotal.toFixed(2)})</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Payment Success Confirmation Screen */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">PAYMENT AUTHORIZED</span>
              <h2 className="text-2xl font-black font-display text-white">Transaction Successful!</h2>
              <p className="text-xs text-[#B8BEC7] max-w-sm mx-auto">
                Your payment of <span className="text-white font-bold">${grandTotal.toFixed(2)}</span> has been safely placed in Sterling Escrow.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] text-left space-y-2 font-mono text-xs max-w-md mx-auto">
              <div className="flex justify-between text-[#B8BEC7]">
                <span>Transaction Ref:</span>
                <span className="text-white font-bold">{transactionId}</span>
              </div>
              <div className="flex justify-between text-[#B8BEC7]">
                <span>Item / Service:</span>
                <span className="text-white truncate max-w-[200px]">{item.title}</span>
              </div>
              <div className="flex justify-between text-[#B8BEC7]">
                <span>Provider:</span>
                <span className="text-white">{item.providerName}</span>
              </div>
              <div className="flex justify-between text-[#B8BEC7]">
                <span>Escrow Status:</span>
                <span className="text-emerald-400 font-bold">SECURED (100% Guaranteed)</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Return to Workspace & Access Service
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
