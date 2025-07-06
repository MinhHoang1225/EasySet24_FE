import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import {
  MapPin,
  Wifi,
  ParkingCircle,
  PawPrint,
  Ban,
  Dumbbell,
  Coffee,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------
 * ATOMS – small reusable form elements
 * ---------------------------------------------------------------- */
interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  className?: string;
}

export const TextField = React.forwardRef<HTMLInputElement, FieldProps>(
  ({ label, name, className, ...props }, ref) => (
    <div className={cn('flex flex-col gap-1', className)}>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} ref={ref} {...props} />
    </div>
  )
);
TextField.displayName = 'TextField';

interface SelectFieldProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}
export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  name,
  options,
  placeholder = 'Select',
  className,
}) => (
  <div className={cn('flex flex-col gap-1', className)}>
    <Label htmlFor={name}>{label}</Label>
    <Select name={name}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

export const CheckboxField: React.FC<
  React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string }
> = ({ label, name, ...props }) => (
  <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
    <input type="checkbox" id={name} name={name} {...props} /> {label}
  </label>
);

/* ------------------------------------------------------------------
 * SIDEBAR CARDS (left column)
 * ---------------------------------------------------------------- */
interface FeatureItemProps {
  icon: React.ReactNode;
  label: string;
}
const FeatureItem: React.FC<FeatureItemProps> = ({ icon, label }) => (
  <div className="flex items-center gap-3">
    <span className="text-primary w-5 h-5">{icon}</span>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </div>
);

export const HotelInformationCard: React.FC = () => {
  const locationList = [
    '0 m to City Centre',
    '24 km to Landvetter Airport',
    '2.5 km to Liseberg Amusement Park',
    '0 m to Gothenburg Central Station',
  ];
  const features = [
    { icon: <Coffee size={18} />, label: 'Breakfast Included' },
    { icon: <Wifi size={18} />, label: 'Free WI‑FI' },
    { icon: <ParkingCircle size={18} />, label: 'Free Parking' },
    { icon: <PawPrint size={18} />, label: 'Pets Welcome' },
    { icon: <Ban size={18} />, label: 'No Smoking' },
    { icon: <Dumbbell size={18} />, label: 'Exercise Centre' },
  ];
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
          <img
            src="https://source.unsplash.com/random/100x100?building"
            alt="Hotel"
            className="w-20 h-20 rounded-md object-cover"
          />
          <div>
            <h2 className="font-bold text-lg">First HotelG</h2>
            <p className="text-sm text-muted-foreground">
              Modern Hotel at Gothenburg Central Station
            </p>
            <div className="flex items-center gap-2 mt-1 text-sm">
              <span>4,325reviews</span>
              <span className="text-xs font-semibold border px-1.5 py-0.5 rounded border-blue-500 text-blue-600">
                9.2
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <img
            src="https://source.unsplash.com/random/100x100?building"
            alt="Hotel"
            className="w-20 h-20 rounded-md object-cover"
          />
          <div className="flex items-center gap-2 font-semibold">
            <MapPin size={18} className="text-primary" />
            <span>Location Information</span>
          </div>
          <ul className="list-disc pl-5 text-sm mt-1 space-y-0.5">
            {locationList.map((loc) => (
              <li key={loc}>{loc}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <img
          src="https://source.unsplash.com/random/100x100?building"
          alt="Hotel"
          className="w-20 h-20 rounded-md object-cover"
        />
          {features.map((f) => (
            <FeatureItem key={f.label} {...f} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export const BookingDetailsCard: React.FC = () => (
  <Card>
    <CardHeader>
      <h3 className="font-semibold text-lg">Your Booking Details</h3>
    </CardHeader>
    <CardContent className="space-y-3 text-sm">
      <div className="flex justify-around">
        <div className="text-center">
          <p className="font-semibold">Check-In</p>
          <p>2 Aug2023</p>
        </div>
        <div className="text-center">
          <p className="font-semibold">Check‑Out</p>
          <p>6Aug2023</p>
        </div>
      </div>
      <ul className="list-disc pl-5 space-y-0.5">
        <li>You will stay4nights</li>
        <li>You selected2rooms for:</li>
        <li>2Adults</li>
        <li>3Children (12,7and5y/o)</li>
        <li>0Infant</li>
      </ul>
    </CardContent>
  </Card>
);

/* Payment summary card */
const PriceRow: React.FC<{
  label: string;
  value: string;
  highlight?: boolean;
  danger?: boolean;
}> = ({ label, value, highlight, danger }) => (
  <div
    className={cn(
      'flex justify-between text-sm',
      highlight && 'font-semibold text-green-600 border-t pt-2',
      danger && 'text-red-500'
    )}
  >
    <span>{label}</span>
    <span>{value}</span>
  </div>
);

export const PaymentSummaryCard: React.FC = () => (
  <Card>
    <CardHeader>
      <h3 className="font-semibold text-lg">Payment Information</h3>
    </CardHeader>
    <CardContent className="space-y-4">
      {/* Price summary */}
      <section className="space-y-1">
        <h4 className="font-semibold">Your Price Summary</h4>
        <PriceRow label="Original Price" value="$960•4nights" />
        <PriceRow label="Loyalty Discount4%" value="$100Discount" danger />
        <PriceRow label="Total Amount For Payment" value="$860" highlight />
      </section>
      {/* Cancellation */}
      <section className="space-y-1">
        <h4 className="font-semibold">Cancellation Policy</h4>
        <div className="flex items-center gap-2 text-sm">
          <CheckCircle size={16} className="text-green-600" />
          <span className="font-medium">Free Cancellation</span>
        </div>
        <p className="text-xs text-gray-600">
          Cancel or rebook no later than 24h before, otherwise you pay 80% of the cost.
        </p>
      </section>
      {/* Payment method */}
      <section className="space-y-2">
        <h4 className="font-semibold">Payment Methods</h4>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div>
            <Label className="block mb-0.5 text-xs">Payment Method</Label>
            <select className="border rounded px-2 py-1 text-sm">
              <option value="paypal">PayPal</option>
              <option value="credit">Credit Card</option>
            </select>
          </div>
          <label className="flex items-center gap-2">
            <input type="radio" name="bookingType" defaultChecked /> Booking For Work
          </label>
        </div>
      </section>
    </CardContent>
  </Card>
);

/* ------------------------------------------------------------------
 * MAIN FORM CARDS (right column)
 * ---------------------------------------------------------------- */
const GuestHeader: React.FC = () => (
  <div className="flex justify-between items-center">
    <div className="flex items-center gap-2">
      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        alt="Avatar"
        className="w-10 h-10 rounded-full object-cover"
      />
      <div>
        <h4 className="text-sm font-medium leading-none">Anna Carinna</h4>
        <p className="text-xs text-muted-foreground">easyset24@gmail.com</p>
      </div>
    </div>
    <button className="text-xs font-medium text-blue-600 underline whitespace-nowrap">
      Check your booking history
    </button>
  </div>
);

const GuestTypeRadios: React.FC = () => (
  <div className="flex gap-4 text-sm">
    <label className="flex items-center gap-1">
      <input type="radio" name="guestType" defaultChecked /> I am the main guest
    </label>
    <label className="flex items-center gap-1">
      <input type="radio" name="guestType" /> Booking for someone else
    </label>
  </div>
);

export const GuestInformationCard: React.FC = () => (
  <Card>
    <CardHeader>
      <GuestHeader />
    </CardHeader>
    <CardContent className="space-y-4">
      <GuestTypeRadios />
      <p className="text-sm text-gray-600">
        Make sure the information that you have already written in your profile is correct.{' '}
        <button className="text-blue-600 underline" type="button">
          Edit profile
        </button>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <TextField label="First Name" name="firstName" required />
        <TextField label="Middle Name" name="middleName" />
        <TextField label="Last Name" name="lastName" required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <TextField label="Email Address" name="email" type="email" required />
        <TextField label="Phone Number" name="phone" type="tel" defaultValue="764378888888" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SelectField
          label="If You Need Assistance"
          name="assistance"
          options={[
            { value: 'none', label: 'Not Provided' },
            { value: 'wheelchair', label: 'Wheelchair' },
            { value: 'hearing', label: 'Hearing Assistance' },
          ]}
        />
        <TextField label="Region / Country" name="country" placeholder="Country" />
      </div>
    </CardContent>
  </Card>
);

/* ---------------- Add To Your Stay ---------------- */
export const AddToYourStayCard: React.FC = () => (
  <Card>
    <CardHeader>
      <h3 className="font-semibold text-lg">Add To Your Stay</h3>
    </CardHeader>
    <CardContent className="space-y-5">
      {/* Flight */}
      <div className="space-y-1">
        <CheckboxField name="needFlight" label="I Will Need A Flight For My Trip" />
        <p className="text-xs text-gray-600 ml-6">
          ✈️ 20% special offer if you book a flight. Flexible flight options from Stockholm to
          Turkey from $766(round trip). Finish booking this stay to get recommendations.
        </p>
      </div>
      {/* Taxi */}
      <div className="space-y-1">
        <CheckboxField name="needTaxi" label="Want To Book A Taxi Or Shuttle Ride In Advance?" />
        <p className="text-xs text-gray-600 ml-6">
          🚗 15% special offer if you rent a taxi. We’ll add taxi options to your booking
          confirmation.
        </p>
      </div>
      {/* Special requests */}
      <div className="space-y-2">
        <h4 className="font-semibold">Special Requests</h4>
        <p className="text-xs text-gray-600">
          Special requests cannot be guaranteed, but the property will do its best to meet your
          needs.
        </p>
        <textarea
          className="border rounded px-3 py-2 text-sm w-full min-h-[80px]"
          placeholder="(Optional)"
        />
        <CheckboxField name="closeRooms" label="I Would Like Rooms Close To Each Other" />
      </div>
      {/* Arrival time */}
      <div className="space-y-2">
        <h4 className="font-semibold">Your Arrival Time</h4>
        <div className="flex items-start gap-2 text-sm">
          <Clock size={16} className="text-primary mt-0.5" />
          <p>Your rooms will be ready for check‑in between 15:00 and 23:00.</p>
        </div>
        <p className="text-xs text-gray-600 ml-6">
          24‑hour front desk – help whenever you need it!
        </p>
      </div>
    </CardContent>
  </Card>
);

/* ------------------------------------------------------------------
 * PAGE WRAPPER
 * ---------------------------------------------------------------- */
export const BookingCheckoutPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: handle submit
    alert('Booking submitted!');
  };

  return (
    <form onSubmit={handleSubmit} className="container mx-auto py-10 px-4">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          <HotelInformationCard />
          <BookingDetailsCard />
          <PaymentSummaryCard />
        </div>
        {/* Main form */}
        <div className="lg:col-span-2 space-y-6">
          <GuestInformationCard />
          <AddToYourStayCard />
          <div className="text-right">
            <Button type="submit" size="lg">
              Pay Now
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default BookingCheckoutPage;
