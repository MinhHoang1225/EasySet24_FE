import { Deal } from "@/types/deal";
import { SquarePen, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import DealTablePagination from "./DealTablePagination";

interface DealTableProps {
  items: Deal[];
  onEdit: (deal: Deal) => void;
  onDelete?: (id: number) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function DealTable({
  items,
  onEdit,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
}: DealTableProps) {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-adminLayout-grey-10 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Start</th>
              <th className="px-4 py-3">End</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((deal) => (
              <tr key={deal.deal_id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 font-semibold text-gray-800">
                  #{deal.deal_id}
                </td>
                <td className="px-4 py-2">{deal.deal_name}</td>
                <td className="px-4 py-2">
                  {dayjs(deal.start_date).format("DD/MM/YYYY")}
                </td>
                <td className="px-4 py-2">
                  {dayjs(deal.end_date).format("DD/MM/YYYY")}
                </td>
                <td className="px-4 py-2">
                  {Number.isInteger(deal.discount_rate * 100)
                    ? deal.discount_rate * 100
                    : (deal.discount_rate * 100).toFixed(2)
                  }% off
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-xl text-xs font-medium ${
                      deal.status === "Ongoing"
                        ? "bg-blue-100 text-blue-600"
                        : deal.status === "Finished"
                        ? "bg-red-100 text-red-500"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {deal.status}
                  </span>
                </td>
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => onEdit(deal)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <SquarePen size={16} />
                  </button>
                  <button
                    onClick={() => onDelete?.(deal.deal_id)}
                    className="text-gray-500 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DealTablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
