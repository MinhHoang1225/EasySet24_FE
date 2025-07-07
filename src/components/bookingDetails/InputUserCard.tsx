// GuestInformationCard.tsx
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { TextField, SelectField } from './fields';
import { useNavigate } from 'react-router-dom';

interface GuestFormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  assistance: string;
  country: string;
  guestType: string;
}

export const GuestInformationCard: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    control,
    formState: { errors },
  } = useForm<GuestFormData>({
    defaultValues: {
      firstName: 'Anna',
      lastName: 'Carinna',
      email: 'easyset24@gmail.com',
      phone: '764378888888',
      country: 'Sweden',
      assistance: 'none',
      guestType: 'main',
    },
  });

  return (
    <Card>
      <CardHeader>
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
          <button
            className="text-xs font-medium text-blue-600 underline whitespace-nowrap"
            onClick={() => navigate('/profile')}
          >
            Check your booking history
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Guest Type */}
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-1">
            <input type="radio" value="main" {...register('guestType')} defaultChecked />I am the
            main guest
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" value="other" {...register('guestType')} />
            Booking for someone else
          </label>
        </div>

        <p className="text-sm text-gray-600">
          Make sure your profile information is correct.{' '}
          <button
            className="text-blue-600 underline"
            type="button"
            onClick={() => navigate('/profile')}
          >
            Edit profile
          </button>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextField label="First Name" {...register('firstName')} required />
          <TextField label="Middle Name" {...register('middleName')} />
          <TextField label="Last Name" {...register('lastName')} required />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextField label="Email Address" type="email" {...register('email')} required />
          <TextField label="Phone Number" type="tel" {...register('phone')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Controller
            name="assistance"
            control={control}
            render={({ field }) => (
              <SelectField
                label="If You Need Assistance"
                name="assistance"
                options={[
                  { value: 'none', label: 'Not Provided' },
                  { value: 'wheelchair', label: 'Wheelchair' },
                  { value: 'hearing', label: 'Hearing Assistance' },
                ]}
                {...field}
              />
            )}
          />
          <TextField label="Region / Country" {...register('country')} />
        </div>
      </CardContent>
    </Card>
  );
};
export const AddToYourStayCard: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-lg">Add To Your Stay</h3>
      </CardHeader>
      <CardContent className="space-y-5">
        <CheckboxField name="needFlight" label="I Will Need A Flight For My Trip" />
        <CheckboxField name="needTaxi" label="Want To Book A Taxi Or Shuttle Ride In Advance?" />

        <div className="space-y-2">
          <h4 className="font-semibold">Special Requests</h4>
          <p className="text-xs text-gray-600">Special requests cannot be guaranteed...</p>
          <textarea
            className="border rounded px-3 py-2 text-sm w-full min-h-[80px]"
            placeholder="(Optional)"
            name="specialRequest"
          />
          <CheckboxField name="closeRooms" label="I Would Like Rooms Close To Each Other" />
        </div>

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
};
