import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Label } from '../ui/label'
import { Clock } from 'lucide-react';
import { Textarea } from '../ui/textarea';
const AddtoStayCard = () => {
  return (
    <div>
       <Card className="mt-4">
          <CardHeader className="text-lg font-semibold">Add To Your Stay</CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-start gap-2">
              <Checkbox id="flight" />
              <Label htmlFor="flight">
                I Will Need A Flight For My Trip
                <br />
                <span className="text-muted-foreground">20% off when you book flight</span>
              </Label>
            </div>
            <p>
              Flexible flight options from Stockholm to Turkiye from SLK 766/round trip. Fnnish
              booking
            </p>
            <p>This stay to get flight recommendations that match your selected dates.</p>
            <div className="flex items-start gap-2">
              <Checkbox id="taxi" />
              <Label htmlFor="taxi">
                Want To Book A Taxi Or Shuttle Ride In Advance?
                <br />
                <span className="text-muted-foreground">10% off when you rent a taxi</span>
              </Label>
            </div>
            <p>Avoid surprises_ get from the airport to your accommodation without a hitch.</p>
            <p>we will add taxi options to your booking confirmation.</p>
            <p className="font-semibold pt-6">Special Requests</p>
            <p className="text-sm">
              Special requests can not be guaranteed _ but the property will do its best to meet
              your needs.
            </p>
            <p>You can always make a special request after your booking is complete! </p>
            <div>
              <Label>(Optional)</Label>
              <Textarea placeholder="Special Requests (optional)" />
              <div className="flex items-start gap-2 mt-3">
                <Checkbox id="closeRooms" />
                <Label htmlFor="closeRooms">I Would Like Rooms Close To Each Other</Label>
              </div>
            </div>

            <p className="font-bold pt-6">Your Arrival time</p>
            <span className="flex gap-2 items-center">
              <Clock></Clock>
              <Label htmlFor="">
                your rooms will be ready for check_in between 15:00 and 23:00
              </Label>
            </span>
            <span className="flex items-center gap-2">
              <Clock></Clock>
              <Label htmlFor="">24-hour front desk_Help wherever you need it!</Label>
            </span>
          </CardContent>
        </Card>
    </div>
  );
};

export default AddtoStayCard;
