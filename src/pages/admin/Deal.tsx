import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Deal } from "@/types/deal";
import DealTable from "@/components/common/DealTable";
import AddDealDialog from "@/components/common/AddDealDialog";
import EditDealDialog from "@/components/common/EditDealDialog";
import { Button } from "@/components/ui/button"
import {
  getDealList,
  createDeal,
  updateDeal,
  deleteDeal,
  getDealsByStatus,
} from "@/services/deal";
import ConfirmDeleteDialog from "@/components/common/ConfirmDeleteDialog";

export default function RatePage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const statusFromURL = searchParams.get("status");
  const pageFromURL = parseInt(searchParams.get("page") || "1", 10);
  const limitFromURL = parseInt(searchParams.get("limit") || "10", 10);

  const [statusFilter, setStatusFilter] = useState<string | null>(statusFromURL);
  const [page, setPage] = useState(pageFromURL);
  const limit = limitFromURL;
  const [totalPages, setTotalPages] = useState(1);
  const [dealToDelete, setDealToDelete] = useState<number | null>(null);

  const fetchData = async (pageNum = 1, status = statusFilter) => {
    setLoading(true);
    try {
      let res;
      if (status) {
        res = await getDealsByStatus(status, pageNum, limit);
        console.log("🔍 Đang lọc theo status:", status);
      } else {
        res = await getDealList(pageNum, limit);
      }

      console.log("📦 Data sau lọc (res.items):", res.items);
      console.log("📄 Tổng số trang:", res.totalPages);

      setDeals(res.items || []);
      setTotalPages(res.totalPages || 1);
      setPage(res.page || 1);
    } catch (err) {
      console.error("❌ Lỗi fetch deals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
    };
    if (statusFilter) {
      params.status = statusFilter;
    }
    setSearchParams(params);
    fetchData(page, statusFilter);
  }, [statusFilter, page]);

  const handleAdd = async (data: Partial<Deal>) => {
    try {
      await createDeal(data);
      setPage(1);
      await fetchData(1, statusFilter);
      setShowAddForm(false);
    } catch (err) {
      console.error("Error when adding deal:", err);
    }
  };

  const handleEdit = async (data: Partial<Deal>) => {
    if (!editingDeal) return;
    try {
      await updateDeal(editingDeal.deal_id, data);
      await fetchData(page, statusFilter);
      setShowEditForm(false);
      setEditingDeal(null);
    } catch (err) {
      console.error("Error when updating deal:", err);
    }
  };

  const handleDelete = async (deal_id: number) => {
    try {
      await deleteDeal(deal_id);
      if (deals.length === 1 && page > 1) {
        const newPage = page - 1;
        setPage(newPage);
        await fetchData(newPage, statusFilter);
      } else {
        await fetchData(page, statusFilter);
      }
    } catch (err) {
      console.error("Error when deleting deal:", err);
    }
  };

  const toggleStatusFilter = (label: string) => {
    const newFilter = statusFilter === label ? null : label;
    setStatusFilter(newFilter);
    setPage(1);
  };

  const STATUSES = ["Ongoing", "New", "Finished"]

  const renderStatusButton = (label: string) => {
    const isActive = statusFilter === label;
    let activeClasses = "";
    if (label === "Ongoing") activeClasses = "bg-blue-100 text-blue-600 border-blue-300";
    else if (label === "Finished") activeClasses = "bg-red-100 text-red-500 border-red-300";
    else if (label === "New") activeClasses = "bg-green-100 text-green-600 border-green-300";

    return (
      <Button
        key={label}
        variant="outline"
        onClick={() => toggleStatusFilter(label)}
        className={`rounded-full px-6 py-2 ${isActive ? activeClasses : "text-gray-600 border-gray-300"}`}
      >
        {label}
      </Button>
    );
  };

  return (
      <div className="space-y-4 bg-adminLayout-grey-40 w-full h-full">
        <div className="px-4 flex items-center justify-between">
          <div className="space-x-2">
            {STATUSES.map(renderStatusButton)}
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="w-[89px] h-[36px] rounded bg-blue-600 text-white"
          >
            Add deal
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : deals.length === 0 ? (
          <p>No deals available.</p>
        ) : (
          <DealTable
            items={deals}
            onEdit={(deal) => {
              setEditingDeal(deal)
              setShowEditForm(true)
            }}
            onDelete={(id) => setDealToDelete(id)}
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}

        <AddDealDialog
          open={showAddForm}
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAdd}
        />

        <EditDealDialog
          open={showEditForm}
          onClose={() => {
            setShowEditForm(false)
            setEditingDeal(null)
          }}
          onSubmit={handleEdit}
          deal={editingDeal}
        />
        <ConfirmDeleteDialog
          open={dealToDelete !== null}
          onConfirm={async () => {
            if (dealToDelete !== null) {
              await handleDelete(dealToDelete);
              setDealToDelete(null);
            }
          }}
          onCancel={() => setDealToDelete(null)}
          title="Delete Deal"
          description="Are you sure you want to delete this deal? This action cannot be undone."
        />
      </div>
    );
}
