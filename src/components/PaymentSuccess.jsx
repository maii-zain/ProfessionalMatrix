import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

export default function PaymentSuccess() {
  const location = useLocation();
  const sessionId = useMemo(() => {
    const q = new URLSearchParams(location.search);
    return q.get("session_id") || "";
  }, [location.search]);

  return (
    <div className="font-[Poppins]" style={{ backgroundColor: "#F3F6F8", color: "#2A3135" }}>
      <Header />
      <main className="py-20 px-6">
        <div className="max-w-xl mx-auto rounded-2xl bg-white p-8 shadow text-center">
          <h1 className="text-3xl font-extrabold text-green-700">تم الدفع بنجاح ✅</h1>
          <p className="mt-3 text-gray-700">
            شكرًا لك! تم استلام الدفعة وسيتم تفعيل خدمتك خلال وقت قصير.
          </p>

          {sessionId && (
            <p className="mt-2 text-xs text-gray-500">
              رقم الجلسة: <span className="font-mono">{sessionId}</span>
            </p>
          )}

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/" className="rounded-lg bg-[#093FB4] text-white px-4 py-2">العودة للرئيسية</Link>
            <Link to="/checkout" className="rounded-lg bg-gray-100 text-gray-900 px-4 py-2">طلب آخر</Link>
          </div>

          <p className="text-xs text-gray-500 mt-6">
            ستصلك فاتورة/إيصال عبر البريد الإلكتروني المُدخل أثناء الدفع.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
