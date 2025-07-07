import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export interface PaymentMethodCardProps {
  method: string;
  onMethodChange: (val: string) => void;
  isForWork: boolean;
  onForWorkChange: (val: boolean) => void;
}

const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  method,
  onMethodChange,
  isForWork,
  onForWorkChange,
}) => (
  <Card className="space-y-4">
    <CardHeader className="text-lg font-semibold">Payment methods</CardHeader>

    <CardContent className="space-y-5">
      {/* Chọn phương thức */}
      <div className="space-y-1 text-sm">
        <p className="font-medium">Payment method</p>
        <Select value={method} onValueChange={onMethodChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose a method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="credit">Credit / Debit card</SelectItem>
            <SelectItem value="paypal">PayPal</SelectItem>
            <SelectItem value="cash">Pay at property</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Đặt cho công tác */}
      <label className="flex items-center gap-2 text-sm">
        <Input
          type="checkbox"
          checked={isForWork}
          onChange={(e) => onForWorkChange(e.target.checked)}
        />
        Booking for work
      </label>
    </CardContent>
  </Card>
);

export default PaymentMethodCard;
