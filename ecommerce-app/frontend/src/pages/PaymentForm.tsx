import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { createPaymentIntent } from "../api/paymentApi";

const stripePromise = loadStripe("pk_test_51SA3zOEIgoXv6aDNiQB08iryKSCmv9jIrCv8gFfrsFNz1K79IWxHwICzliRoCTNLf3IYMjguhrfN5UyfutYGxBgQ00W8FHINAd");

interface PaymentFormProps {
  amount: number;
  token: string;
  onSuccess: (paymentId: string) => void;
}

const CheckoutForm: React.FC<PaymentFormProps> = ({ amount, token, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError("");

    try {
      const { clientSecret, id } = await createPaymentIntent(token, amount);

      const card = elements.getElement(CardElement);
      if (!card) throw new Error("Card element not found");

      const result = await stripe.confirmCardPayment(clientSecret, { payment_method: { card } });

      if (result.error) setError(result.error.message || "Payment failed");
      else if (result.paymentIntent?.status === "succeeded") onSuccess(id);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement options={{ style: { base: { fontSize: "16px", color: "#32325d" } } }} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay $${amount.toFixed(2)}`}
      </button>
    </form>
  );
};

export const PaymentFormWrapper: React.FC<PaymentFormProps> = (props) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm {...props} />
  </Elements>
);
