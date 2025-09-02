// src/pages/CheckoutPage.jsx
import React from "react";
import CheckoutForm from "../components/CheckoutForm";
import Header from "../components/header";
import Footer from "../components/footer";
import { FaLock, FaShieldAlt, FaHeadset, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import bg from "../assets/goes.jpg"; // Satellite background image (imported correctly)

export default function CheckoutPage() {
  return (
    <div
      className="font-[Poppins]"
      style={{ backgroundColor: "#F3F6F8", color: "#2A3135" }}
    >
      {/* Header */}
      <Header />

      {/* Hero */}
      <section className="relative">
        <div
          className="h-48 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${bg})` }}
        />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 -mt-24">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h1
              className="text-2xl md:text-3xl font-extrabold"
              style={{ color: "#093FB4" }}
            >
              Secure Payment
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Enter your details to complete the order. You will be redirected
              to a secure Stripe checkout page — we do not store card data.
            </p>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Checkout Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow">
              <div className="flex items-center justify-between mb-4">
                <h2
                  className="text-xl font-bold"
                  style={{ color: "#093FB4" }}
                >
                  Order & Payment Details
                </h2>
                <Link
                  to="/"
                  className="text-sm underline text-gray-600 hover:text-gray-800"
                >
                  Back to Home
                </Link>
              </div>

              <CheckoutForm />

              {/* Trust badges */}
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <FaLock className="text-green-700" />
                  Standard Encryption (HTTPS/TLS)
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <FaShieldAlt className="text-green-700" />
                  Certified Payment Gateway
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <FaHeadset className="text-green-700" />
                  Post-purchase Email Support
                </div>
              </div>
            </div>
          </div>

          {/* Right: Summary / Help */}
          <aside className="lg:col-span-1">
            <div className="rounded-2xl bg-white p-6 shadow">
              <h3
                className="text-lg font-bold mb-3"
                style={{ color: "#093FB4" }}
              >
                Quick Summary
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="mt-1 text-[#2E7D32]" />
                  Select the plan and quantity inside the form.
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="mt-1 text-[#2E7D32]" />
                  Add contact and billing details (optional: address).
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="mt-1 text-[#2E7D32]" />
                  You will be redirected to Stripe to securely enter card
                  details.
                </li>
              </ul>

              <div className="mt-5 rounded-xl bg-[#FFFCFB] p-4">
                <p className="text-sm text-gray-700">
                  Do you have special requirements or a Purchase Order (PO)?
                  <br />
                  <span className="font-semibold">Contact us:</span>{" "}
                  <a
                    className="underline"
                    href="mailto:contact@saudiaispace.com"
                  >
                    contact@saudiaispace.com
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow mt-6">
              <h3
                className="text-lg font-bold mb-3"
                style={{ color: "#093FB4" }}
              >
                Frequently Asked Questions
              </h3>
              <details className="border-b py-2">
                <summary className="cursor-pointer text-sm font-semibold">
                  Can I get a tax invoice?
                </summary>
                <p className="text-sm text-gray-700 mt-2">
                  Yes, after payment you will automatically receive a receipt/
                  invoice by email via Stripe. We can issue an official invoice
                  upon request.
                </p>
              </details>
              <details className="border-b py-2">
                <summary className="cursor-pointer text-sm font-semibold">
                  Do you store my card details?
                </summary>
                <p className="text-sm text-gray-700 mt-2">
                  No. The payment is processed directly on Stripe (PCI-DSS
                  compliant). We do not store card information on our servers.
                </p>
              </details>
              <details className="py-2">
                <summary className="cursor-pointer text-sm font-semibold">
                  What happens after completing payment?
                </summary>
                <p className="text-sm text-gray-700 mt-2">
                  The service will be activated or we will contact you shortly.
                  You will be automatically redirected to a payment confirmation
                  page on our site.
                </p>
              </details>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
