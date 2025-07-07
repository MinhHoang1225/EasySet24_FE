import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export interface PaymentSummaryCardProps {
  original: number;     // giá gốc
  discountPercent: number;
  discountAmount: number;
  total: number;
}

const currency = (v: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    v
  );

const PaymentSummaryCard: React.FC<PaymentSummaryCardProps> = ({
  original,
  discountPercent,
  discountAmount,
  total,
}) => (
  <Card className="space-y-4">
    <CardHeader className="space-y-1">
      <h2 className="text-lg font-semibold">Payment information</h2>
      <p className="text-sm text-muted-foreground">Your price summary</p>
    </CardHeader>

    <CardContent className="space-y-3 text-sm">
      <div className="flex justify-between">
        <span>Original price</span>
        <span className="font-medium">{currency(original)}</span>
      </div>
      <div className="flex justify-between">
        <span>
          EasySet24 loyalty&nbsp;discount ({discountPercent}%)
        </span>
        <span className="text-destructive">‑{currency(discountAmount)}</span>
      </div>
      <hr />
      <div className="flex justify-between font-semibold text-base">
        <span>Total to pay</span>
        <span>{currency(total)}</span>
      </div>

      {/* Chính sách huỷ */}
      <div className="mt-4 space-y-1 rounded-md border p-3">
        <div className="flex items-center gap-2 font-medium">
          <AlertCircle className="h-4 w-4" />
          Free cancellation
        </div>
        <p className="text-xs leading-snug text-muted-foreground">
          Cancel / re‑book no later than 24 h before check‑in, otherwise you pay
          80 % of the cost.
        </p>
      </div>
    </CardContent>
  </Card>
);

export default PaymentSummaryCard;
