import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface BankCardProps {
  register: any;
  errors: any;
}

const BankCard: React.FC<BankCardProps> = ({ register, errors }) => {
  return (
    <Card className="mt-4">
      <CardHeader className="text-lg font-semibold">Bank Card Information</CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex gap-4 flex-wrap">
          {/* Full Name */}
          <div className="flex flex-col">
            <Label htmlFor="cardName">Full Name on Card</Label>
            <Input
              {...register("cardName", {
                required: "Card name is required",
                minLength: { value: 2, message: "Name is too short" },
              })}
              placeholder="Full Name On The Card"
              className="w-[175px]"
            />
            <p className="text-sm text-red-500">{errors.cardName?.message}</p>
          </div>

          {/* Card Number */}
          <div className="flex flex-col">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              {...register("cardNumber", {
                required: "Card number is required",
                pattern: {
                  value: /^[0-9]{13,19}$/,
                  message: "Invalid card number",
                },
              })}
              placeholder="1234 5678 9012 3456"
              className="w-[208px]"
            />
            <p className="text-sm text-red-500">{errors.cardNumber?.message}</p>
          </div>

          {/* Expiry Date */}
          <div className="flex flex-col">
            <Label htmlFor="expiryDate">Expiry Date</Label>
            <Input
              {...register("expiryDate", {
                required: "Expiry date is required",
                pattern: {
                  value: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
                  message: "Format must be MM/YY",
                },
              })}
              placeholder="MM/YY"
              className="w-[80px]"
            />
            <p className="text-sm text-red-500">{errors.expiryDate?.message}</p>
          </div>

          {/* CVV */}
          <div className="flex flex-col">
            <Label htmlFor="cvv">CVV</Label>
            <Input
              {...register("cvv", {
                required: "CVV is required",
                pattern: {
                  value: /^[0-9]{3,4}$/,
                  message: "CVV must be 3 or 4 digits",
                },
              })}
              placeholder="123"
              className="w-[80px]"
            />
            <p className="text-sm text-red-500">{errors.cvv?.message}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BankCard;
