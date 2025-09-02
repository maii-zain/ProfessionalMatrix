// src/components/CheckoutForm.js
import React, { useState } from "react";
const BACKEND = process.env.REACT_APP_BACKEND || "http://localhost:8000";
const PUBLISHABLE = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || "";

const PLANS = [
  { id: "starter", name: "Starter", qtyDefault: 1 },
  { id: "pro", name: "Pro", qtyDefault: 1 },
  { id: "enterprise", name: "Enterprise", qtyDefault: 1 },
];

export default function CheckoutForm() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    company: "",
    phone: "",
    plan: "starter",
    quantity: 1,
    notes: "",
    address_line1: "",
    address_city: "",
    address_country: "SA",
  });
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "quantity" ? Number(value) : value }));
  };

  const validate = () => {
    if (!form.full_name.trim()) return "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Invalid email address";
    if (form.quantity < 1) return "Quantity must be at least 1";
    return "";
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const v = validate();
    if (v) return setError(v);

    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/api/payments/create-checkout-session/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data?.id) {
        const stripeJs = await import("@stripe/stripe-js");
        const stripe = await stripeJs.loadStripe(PUBLISHABLE);
        await stripe.redirectToCheckout({ sessionId: data.id });
      } else {
        setError(data?.error || "Failed to create checkout session");
      }
    } catch (err) {
      setError("Connection error with server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-6 shadow">
      <div className="grid md:grid-cols-2 gap-3">
        <input className="rounded-xl border px-4 py-3" name="full_name" placeholder="Full Name *" value={form.full_name} onChange={onChange} required />
        <input className="rounded-xl border px-4 py-3" name="email" type="email" placeholder="Email Address *" value={form.email} onChange={onChange} required />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <input className="rounded-xl border px-4 py-3" name="company" placeholder="Company / Organization" value={form.company} onChange={onChange} />
        <input className="rounded-xl border px-4 py-3" name="phone" placeholder="Phone Number" value={form.phone} onChange={onChange} />
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <select className="rounded-xl border px-4 py-3" name="plan" value={form.plan} onChange={onChange}>
          {PLANS.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <input className="rounded-xl border px-4 py-3" name="quantity" type="number" min={1} placeholder="Quantity" value={form.quantity} onChange={onChange} />
        <input className="rounded-xl border px-4 py-3" name="address_country" placeholder="Country (e.g. SA)" value={form.address_country} onChange={onChange} />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <input className="rounded-xl border px-4 py-3" name="address_line1" placeholder="Street Address" value={form.address_line1} onChange={onChange} />
        <input className="rounded-xl border px-4 py-3" name="address_city" placeholder="City" value={form.address_city} onChange={onChange} />
      </div>

      <textarea className="rounded-xl border px-4 py-3" name="notes" rows={4} placeholder="Additional Notes" value={form.notes} onChange={onChange} />

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg text-white text-sm px-4 py-3 hover:opacity-90 transition disabled:opacity-60"
        style={{ backgroundColor: "#093FB4" }}
      >
        {loading ? "Redirecting to payment page..." : "Proceed to Secure Payment"}
      </button>

      <p className="text-xs text-gray-500 text-center">
        You will be redirected to a secure Stripe payment page. Your card details will not be stored on our servers.
      </p>
    </form>
  );
}
