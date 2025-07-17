import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { CarFront, Clock, icons, Plane } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const addOns = [
  {
    id: 'flight',
    icon: Plane,
    title: 'I Will Need A Flight For My Trip',
    description: '20% off when you book flight',
    notes: [
      'Flexible flight options from Stockholm to Turkiye from SLK 766/round trip. Finish booking',
      'This stay to get flight recommendations that match your selected dates.',
    ],
  },
  {
    id: 'taxi',
    icon: CarFront,
    title: 'Want To Book A Taxi Or Shuttle Ride In Advance?',
    description: '10% off when you rent a taxi',
    notes: [
      'Avoid surprises – get from the airport to your accommodation without a hitch.',
      'We will add taxi options to your booking confirmation.',
    ],
  },
];

const AddToStayCard = () => {
  return (
    <Card className="mt-4">
      <CardHeader className="text-lg font-semibold">Add To Your Stay</CardHeader>
      <CardContent className="space-y-6 text-sm">
        {addOns.map((item) => (
          <div key={item.id}>
            <div className="flex items-start gap-2">
              <Checkbox id={item.id} />
              <Label htmlFor={item.id}>
                {item.title}
                <br />
                <p className="flex mt-2 text-xs text-root-gray-500">
                <item.icon className="w-4 h-4 mr-1" />
                <span className="text-xs">{item.description}</span>
                </p>
             
              </Label>
            </div>
            {item.notes.map((note, i) => (
              <p key={i} className="pt-3 ">
                {note}
              </p>
            ))}
          </div>
        ))}

        <h3 className="font-semibold pb-4">Special Requests</h3>
        <span className="text-sm">
          Special requests can not be guaranteed - but the property will do its best to meet your
          needs.
        </span>
        <br />
        <span>You can always make a special request after your booking is complete!</span>
        <div>
          <Label htmlFor="specialRequest">(Optional)</Label>
          <Textarea id="specialRequest" placeholder="Special Requests (optional)" />
          <div className="flex items-start gap-2 mt-3">
            <Checkbox id="closeRooms" />
            <Label htmlFor="closeRooms">I Would Like Rooms Close To Each Other</Label>
          </div>
        </div>

        <h3 className="font-semibold pt-4">Your Arrival Time</h3>
        <span className="flex gap-2 items-center">
          <Clock />
          <Label htmlFor="">Your rooms will be ready for check-in at 14:00</Label>
        </span>
        <span className="flex items-center gap-2">
          <Clock />
          <Label htmlFor="">24-hour front desk - Help whenever you need it!</Label>
        </span>
      </CardContent>
    </Card>
  );
};

export default AddToStayCard;
