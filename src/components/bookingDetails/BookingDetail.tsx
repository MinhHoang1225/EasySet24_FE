import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

interface GuestBreakdown {
  adults: number;
  children: number[];
  infants: number;
}

export interface BookingDetailsCardProps {
  checkIn: Date;
  checkOut: Date;
  rooms: number;
  guest: GuestBreakdown;
}

const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? "s" : ""}`;

const BookingDetailsCard: React.FC<BookingDetailsCardProps> = ({
  checkIn,
  checkOut,
  rooms,
  guest,
}) => {
  const nights =
    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24);

  return (
    <Card className="space-y-4">
      <CardHeader className="text-lg font-semibold">
        Your booking details
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Ngày ở */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Check-in</p>
            <p>{format(checkIn, "EEE, dd MMM yyyy")}</p>
          </div>
          <div>
            <p className="font-medium">Check-out</p>
            <p>{format(checkOut, "EEE, dd MMM yyyy")}</p>
          </div>
        </div>

        {/* Thông tin tổng hợp */}
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>You will stay {plural(nights, "night")}</li>
          <li>
            You selected {plural(rooms, "room")} for&nbsp;
            {plural(guest.adults, "adult")}
          </li>
          {guest.children.length > 0 && (
            <li>
              {plural(guest.children.length, "child")} (
              {guest.children.join(", ")} years old)
            </li>
          )}
          {guest.infants > 0 && <li>{plural(guest.infants, "infant")}</li>}
        </ul>
      </CardContent>
    </Card>
  );
};

export default BookingDetailsCard;
