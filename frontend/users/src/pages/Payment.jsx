import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import PaymentForm from "../components/PaymentForm";
import { placeOrder } from "../store/slices/orderSlice";

const STRIPE_PUBLIC_KEY =
  "pk_test_51TpDBEGgU3C1O9EcoFeissKZzAHj0VpwUwXGXeTGeShadV7dvjS1t08Gh4R1SH5svT3ZFogUWeIBNT9qgu7xmdJN00c0erQ9yS";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const inputClasses =
  "w-full rounded-lg border border-[#E7DFD1] bg-white px-3.5 py-2.5 text-sm text-[#2A2420] " +
  "placeholder:text-[#A79E8E] outline-none transition " +
  "focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15";
const labelClasses = "block text-xs font-medium text-[#5B564E] mb-1.5";

const Payment = () => {
  // --- Hooks: always called, in the same order, every render ---
  const { authUser } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);
  const { placingOrder } = useSelector((state) => state.order);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [stripePromise, setStripePromise] = useState(null);
  const [step, setStep] = useState(1); // 1 = shipping, 2 = payment
  const [shippingDetails, setShippingDetails] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  useEffect(() => {
    loadStripe(STRIPE_PUBLIC_KEY).then(setStripePromise);
  }, []);

  const items = cart || [];
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCharge = total > 1999 ? 0 : 99;
  const tax = total * 0.18;
  const totalWithTax = total + tax + shippingCharge;

  // --- Guards render, not return-navigate ---
  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  if (!items.length) {
    return <Navigate to="/cart" replace />;
  }

  const handleShippingChange = (e) => {
    setShippingDetails({ ...shippingDetails, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = () => {
    dispatch(
      placeOrder({
        ...shippingDetails,
        orderItems: items,
        paymentMethod: "stripe",
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => (step === 1 ? navigate("/cart") : setStep(1))}
            className="text-[#5B564E] hover:text-[#8B1E3F] transition"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1
            className="text-2xl md:text-3xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Checkout
          </h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8">
          {[
            { n: 1, label: "Shipping" },
            { n: 2, label: "Payment" },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 text-sm font-medium ${
                  step >= s.n ? "text-[#8B1E3F]" : "text-[#A79E8E]"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs
                    ${step > s.n ? "bg-[#8B1E3F] text-white" : step === s.n ? "border-2 border-[#8B1E3F]" : "border border-[#E7DFD1]"}`}
                >
                  {step > s.n ? <Check size={13} /> : s.n}
                </span>
                {s.label}
              </div>
              {i === 0 && <div className="w-10 h-px bg-[#E7DFD1]" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          {/* Step content */}
          <div>
            {step === 1 && (
              <form
                onSubmit={handleShippingSubmit}
                className="bg-white border border-[#EFE8DA] rounded-2xl p-6"
              >
                <h2 className="text-sm font-semibold text-[#2A2420] mb-4">Shipping Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className={labelClasses}>Full name</label>
                    <input
                      name="fullName"
                      value={shippingDetails.fullName}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Phone</label>
                    <input
                      name="phone"
                      value={shippingDetails.phone}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Pincode</label>
                    <input
                      name="pincode"
                      value={shippingDetails.pincode}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClasses}>Address</label>
                    <input
                      name="address"
                      value={shippingDetails.address}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>City</label>
                    <input
                      name="city"
                      value={shippingDetails.city}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>State</label>
                    <input
                      name="state"
                      value={shippingDetails.state}
                      onChange={handleShippingChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-3
                    hover:bg-[#6E1731] transition-colors"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="bg-white border border-[#EFE8DA] rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-[#2A2420] mb-4">Payment</h2>
                {!stripePromise ? (
                  <div className="flex items-center justify-center py-10 text-[#8C8577] text-sm gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    Loading payment form…
                  </div>
                ) : (
                  <Elements stripe={stripePromise}>
                    <PaymentForm
                      amount={totalWithTax}
                      onPlaceOrder={handlePlaceOrder}
                      isPlacing={placingOrder}
                    />
                  </Elements>
                )}
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="bg-white border border-[#EFE8DA] rounded-2xl p-6 h-fit">
            <h2 className="text-sm font-semibold text-[#2A2420] mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm max-h-48 overflow-y-auto mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-[#5B564E]">
                  <span className="truncate pr-2">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="shrink-0">{money(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#EFE8DA] pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5B564E]">
                <span>Subtotal</span>
                <span>{money(total)}</span>
              </div>
              <div className="flex justify-between text-[#5B564E]">
                <span>Tax (18%)</span>
                <span>{money(tax)}</span>
              </div>
              <div className="flex justify-between text-[#5B564E]">
                <span>Shipping</span>
                <span>{shippingCharge === 0 ? "Free" : money(shippingCharge)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[#2A2420] pt-2 border-t border-[#EFE8DA] mt-2">
                <span>Total</span>
                <span>{money(totalWithTax)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;