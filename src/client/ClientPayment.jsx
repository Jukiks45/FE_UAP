import { useEffect, useState } from "react";
import { getSnapToken } from "../api/payment";
import { getUser } from "../utils/auth";

export default function ClientPayment() {
  const user = getUser();
  const params = new URLSearchParams(window.location.search);
  const orderUuid = params.get("order");

  const [loading, setLoading] = useState(true);
  const [snapToken, setSnapToken] = useState("");

  useEffect(() => {
    if (!user || user.role !== "client") {
      window.location.href = "/login";
      return;
    }

    getSnapToken(orderUuid)
      .then((res) => {
        setSnapToken(res.snap_token);
        setLoading(false);
      })
      .catch(() => {
        alert("Gagal memproses pembayaran");
        setLoading(false);
      });
  }, []);

  const payNow = () => {
    window.snap.pay(snapToken, {
      onSuccess: function () {
        alert("Pembayaran berhasil!");
        window.location.href = "/client";
      },
      onPending: function () {
        alert("Menunggu pembayaran...");
      },
      onError: function () {
        alert("Pembayaran gagal");
      },
      onClose: function () {
        alert("Popup ditutup");
      },
    });
  };

  if (loading) {
    return <p className="p-10">Menyiapkan pembayaran...</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-xl shadow text-center">
        <h2 className="text-2xl font-bold mb-6">
          Pembayaran
        </h2>

        <button
          onClick={payNow}
          className="bg-primary text-white px-6 py-3 rounded hover:bg-primary-dark"
        >
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
}
