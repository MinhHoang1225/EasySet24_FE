import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, Pencil } from "lucide-react";

interface BookingHistoryCardProps {
  avatar: string;
  email: string;
}

const BookingHistoryCard: React.FC<BookingHistoryCardProps> = ({
  avatar,
  email,
}) => {
  const [bookingFor, setBookingFor] = useState<"self" | "other">("self");

  return (
    <div className="space-y-6">
      <Card className="flex items-center gap-4 p-4">
        <img
          src={avatar}
          alt="User avatar"
          className="h-10 w-10 rounded-full object-cover"
        />
        <CardContent className="p-0">
          <p className="text-sm text-muted-foreground">{email}</p>
        </CardContent>
      </Card>

      <Button className="w-full justify-between" variant="outline">
        <span>Check your booking history</span>
        <ChevronRight className="h-4 w-4" />
      </Button>

      <div className="space-y-2">
        <p className="text-sm font-medium">Who are you booking for?</p>
        <label className="flex items-center gap-2 text-sm">
          <Input
            type="radio"
            name="bookingFor"
            value="self"
            checked={bookingFor === "self"}
            onChange={() => setBookingFor("self")}
          />
          I am the main guest
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Input
            type="radio"
            name="bookingFor"
            value="other"
            checked={bookingFor === "other"}
            onChange={() => setBookingFor("other")}
          />
          Booking is for someone else
        </label>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Enter your information</h2>
        <p className="text-sm text-muted-foreground">
          Make sure the information written in your profile is correct.
        </p>
        <Button
          variant="ghost"
          className="inline-flex items-center gap-2 text-sm p-0"
        >
          <Pencil className="h-4 w-4" />
          Edit Profile
        </Button>
      </div>
    </div>
  );
};

export default BookingHistoryCard;
