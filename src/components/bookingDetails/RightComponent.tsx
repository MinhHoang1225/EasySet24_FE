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
