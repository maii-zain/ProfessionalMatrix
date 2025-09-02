import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

export default function PaymentCancelled() {
  return (
    <div className="font-[Poppins]" style={{ backgroundColor: "#F3F6F8", color: "#2A3135" }}>
      <Header />
      <main className="py-20 px-6">
        <div className="max-w-xl mx-auto rounded-2xl bg-white p-8 shadow text-center">
          <h1 className="text-3xl font-extrabold text-red-700">تم إلغاء العملية ❌</h1>
          <p className="mt-3 text-gray-700">
            لم يتم خصم أي مبلغ. يمكنك المحاولة مرة أخرى وقتما تشائين.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/checkout" className="rounded-lg bg-[#093FB4] text-white px-4 py-2">المحاولة مرة أخرى</Link>
            <Link to="/" className="rounded-lg bg-gray-100 text-gray-900 px-4 py-2">العودة للرئيسية</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
