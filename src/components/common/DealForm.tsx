import React, { useState, useEffect } from "react"
import { Deal } from "@/types/deal"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

type Props = {
  initialData?: Partial<Deal>
  onSave: (data: Partial<Deal>) => void
  onCancel: () => void
}

export default function DealForm({ initialData = {}, onSave, onCancel }: Props) {
  const todayISO = new Date().toISOString().split("T")[0] // yyyy-MM-dd

  const [formData, setFormData] = useState(() => {
    const isAddMode = !initialData.deal_id;

    // discount_rate_input để hiển thị trên UI (0-100)
    const discount_rate_input =
      initialData.discount_rate !== undefined
        ? (initialData.discount_rate * 100).toString()
        : "";

    return {
      ...initialData,
      start_date: isAddMode
        ? todayISO
        : initialData.start_date?.slice(0, 10) || "",
      end_date: isAddMode
        ? todayISO
        : initialData.end_date?.slice(0, 10) || "",
      discount_rate_input,
    };
  });

  useEffect(() => {
    if (formData.start_date) {
      const today = new Date().toISOString().split("T")[0]
      const status =
        formData.start_date <= today ? "Ongoing" : "New"
      setFormData((prev) => ({ ...prev, status }))
    }
  }, [formData.start_date])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "discount_rate") {
      // Cho phép số + 1 dấu chấm
      let cleaned = value.replace(/[^0-9.]/g, "");
      const parts = cleaned.split(".");
      if (parts.length > 2) {
        cleaned = parts[0] + "." + parts.slice(1).join("");
      }

      // Giới hạn 0-100
      let num = parseFloat(cleaned);
      if (!isNaN(num) && num > 100) cleaned = "100";

      // ✅ Làm tròn khi lưu discount_rate để tránh lỗi 3.5000000000000004
      setFormData((prev) => ({
        ...prev,
        discount_rate_input: cleaned,
        discount_rate: cleaned
          ? Math.round((parseFloat(cleaned) / 100) * 10000) / 10000
          : undefined,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleDateChange = (name: "start_date" | "end_date", date: Date | null) => {
    if (!date) return
    const isoDate = date.toISOString().split("T")[0] // yyyy-MM-dd
    setFormData((prev) => ({
      ...prev,
      [name]: isoDate,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const discountValue = Number(formData.discount_rate)
    const adjustedData = {
      ...formData,
      discount_rate: isNaN(discountValue) ? 0 : discountValue,
    }
    onSave(adjustedData)
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 p-4">
      {/* Deal Name */}
      <div>
        <label className="block text-sm mb-1">Deal Name</label>
        <Input
          type="text"
          name="deal_name"
          value={formData.deal_name || ""}
          onChange={handleChange}
          placeholder="Enter deal name"
          required
        />
      </div>

      {/* Status (readonly) */}
      <div>
        <label className="block text-sm mb-1">Status</label>
        <Input
          readOnly
          value={formData.status || ""}
          className={`bg-gray-50 text-sm
            ${formData.status === "Ongoing" ? "text-blue-600" : ""}
            ${formData.status === "New" ? "text-green-600" : ""}
            ${formData.status === "Finished" ? "text-red-600" : ""}
          `}
        />
      </div>

      {/* Start Date */}
      <div>
        <label className="block text-sm mb-1">Start Date</label>
        <DatePicker
          selected={formData.start_date ? new Date(formData.start_date) : null}
          onChange={(date) => handleDateChange("start_date", date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="dd/mm/yyyy"
          className="w-full border rounded px-3 py-2 text-sm"
          dropdownMode="select"
        />
      </div>

      {/* End Date */}
      <div>
        <label className="block text-sm mb-1">End Date</label>
        <DatePicker
          selected={formData.end_date ? new Date(formData.end_date) : null}
          onChange={(date) => handleDateChange("end_date", date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="dd/mm/yyyy"
          minDate={formData.start_date ? new Date(formData.start_date) : new Date()}
          className="w-full border rounded px-3 py-2 text-sm"
          dropdownMode="select"
        />
      </div>

      {/* Discount */}
      <div className="col-span-2">
        <label className="block text-sm mb-1">Discount (%)</label>
        <Input
          type="text"
          inputMode="decimal"
          name="discount_rate"
          value={formData.discount_rate_input}
          onChange={handleChange}
          placeholder="Enter discount"
          className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>

      {/* Buttons */}
      <div className="col-span-2 flex justify-end gap-2 mt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}
