import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { m } from "framer-motion";

const PaymentInfo = () => {
  const { booking_id } = useParams();
  const [formData, setFormData] = useState({
    card_name: "",
    card_number: "",
    exp_date: "",
    method: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  // Gọi API để lấy thông tin payment
  useEffect(() => {
    const fetchPayment = async () => {
      try {
        const res = await axios.get(`/api/user/payment/${booking_id}`);
        const { card_name, card_number, exp_date, method } = res.data.data || {};
        setFormData({
          card_name: card_name || "",
          card_number: card_number || "",
          exp_date: exp_date ? formatExpDate(exp_date) : "",
          method: method || "",
        });
      } catch (error) {
        console.error("Failed to fetch payment:", error);
      }
    };
    fetchPayment();
  }, [booking_id]);

  // Format YYYY-MM-DD -> MM/YY
  const formatExpDate = (date: string) => {
    const d = new Date(date);
    const month = `${d.getMonth() + 1}`.padStart(2, "0");
    const year = `${d.getFullYear()}`.slice(-2);
    return `${month}/${year}`;
  };

  // Khi thay đổi input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const payload = {
        ...formData,
        booking_id,
      };
      await axios.put(`/api/payment/${booking_id}`, payload);
      alert("Payment info updated!");
      setIsEdit(false);
    } catch (err) {
      console.error("Failed to update payment:", err);
      alert("Failed to update payment info");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-md shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Payment</h2>
        {!isEdit && (
          <button onClick={() => setIsEdit(true)} className="text-blue-500 hover:underline">
            Edit
          </button>
        )}
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Securely Add Or Remove Payment Methods To Make It Easier When You Book.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Name On The Card</label>
          <input
            type="text"
            name="card_name"
            value={formData.card_name}
            onChange={handleChange}
            disabled={!isEdit}
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Card Number</label>
          <input
            type="text"
            name="card_number"
            value={formData.card_number}
            onChange={handleChange}
            disabled={!isEdit}
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Exp Date</label>
          <input
            type="text"
            name="exp_date"
            placeholder="MM/YY"
            value={formData.exp_date}
            onChange={handleChange}
            disabled={!isEdit}
            className="w-full border rounded p-2"
          />
        </div>
      </div>

      {isEdit && (
        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={() => setIsEdit(false)}
            className="px-4 py-2 border rounded text-gray-700"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentInfo;
