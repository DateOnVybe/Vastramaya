import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Lock, Loader2 } from "lucide-react";
import { setOrderStep } from "../store/slices/orderSlice";
import { clearCart } from "../store/slices/cartSlice";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const cardElementOptions = {
  style: {
    base: {
      fontSize: "14px",
      color: "#2A2420",
      "::placeholder": { color: "#A79E8E" },
    },
    invalid: { color: "#8B1E3F" },
  },
};

const PaymentForm = ({ amount, onPlaceOrder, isPlacing }) => {
  const clientSecret = useSelector((state) => state.order.paymentIntent);
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setErrorMessage("");
    setIsProcessing(true);

    const cardElement = elements.getElement(CardElement);
    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: cardElement },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsProcessing(false);
      return; // stop here — do NOT clear cart or advance the order on failure
    }

    if (paymentIntent.status === "succeeded") {
      // Payment confirmed by Stripe — now actually create the order in our backend
      onPlaceOrder?.();
      dispatch(setOrderStep(3));
      dispatch(clearCart());
      navigate("/orders");
    }

    setIsProcessing(false);
  };

  const busy = isProcessing || isPlacing;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {typeof amount === "number" && (
        <div className="flex items-center justify-between text-sm bg-[#F5F1E8] rounded-lg px-4 py-3">
          <span className="text-[#5B564E]">Amount to pay</span>
          <span className="font-semibold text-[#2A2420]">{money(amount)}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-[#5B564E] mb-1.5">Card details</label>
        <div className="rounded-lg border border-[#E7DFD1] bg-white px-3.5 py-3 focus-within:border-[#8B1E3F] focus-within:ring-2 focus-within:ring-[#8B1E3F]/15 transition">
          <CardElement options={cardElementOptions} />
        </div>
      </div>

      {errorMessage && <p className="text-xs text-[#8B1E3F]">{errorMessage}</p>}

      <button
        type="submit"
        disabled={!stripe || busy}
        className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#8B1E3F] text-white
          text-sm font-medium py-3.5 hover:bg-[#6E1731] transition-colors
          disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {busy && <Loader2 size={16} className="animate-spin" />}
        {busy ? "Processing…" : `Pay ${typeof amount === "number" ? money(amount) : ""}`}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-[#A79E8E]">
        <Lock size={11} />
        Payments are encrypted and processed securely by Stripe.
      </p>
    </form>
  );
};

export default PaymentForm;