import React, { useEffect, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem, customRadioClass } from '../ui/radio-group';
import { BookingFormValues } from '@/pages/user/BookingCheckout';
import { Button } from '../ui/button';
import { ChevronRight, Pencil } from 'lucide-react';
import { getUser } from '@/services/profile';
import { getCurrentUser } from '@/lib/auth';
import { useNavigate } from 'react-router-dom';

interface GuestInfoCardProps {
  form: UseFormReturn<BookingFormValues>;
}
export default function GuestInfoCard({ form }: GuestInfoCardProps) {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const mainGuestOptions = [
    {
      value: 'self',
      id: 'mainGuestSelf',
      label: 'I am the main guest',
    },
    {
      value: 'someoneElse',
      id: 'mainGuestOther',
      label: 'Booking is for someone else',
    },
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user=getCurrentUser();
        if (!user) throw new Error('User not found in storage');

        const id = user?.id;
        if (!id) throw new Error('Invalid user ID');

        const data = await getUser(id); 
        setUser(data);

        form.setValue('firstName', data.first_name || '');
        form.setValue('lastName', data.last_name || '');
        form.setValue('email', data.email || '');
        form.setValue('phone', data.phone || '');
      } catch (error) {
        console.error('Failed to load user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [form]);

  return (
    <Form {...form}>
      <Card className="p-4 flex flex-col gap-4 relative">
        <div className="flex justify-between items-start">
          <div className="flex gap-2 items-center">
            <img
              src={user?.avatar || '/assets/images/avatar.png'}
              alt="avatar"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{user?.email}</p>
            </div>
          </div>
            <Button
              variant="outline"
              type="button"
              className="justify-between"
              onClick={() => {
              navigate('/user/bookingHistories');
              }}
            >
              <span className="flex items-center gap-1">
              Booking history <ChevronRight className="h-4 w-4" />
              </span>
            </Button>
        </div>
        <FormField
          control={form.control}
          name="mainGuest"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center justify-between space-y-0">
              <FormLabel className="font-semibold text-md">Who are you booking for?</FormLabel>
              <FormControl>
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="flex gap-4"
                >
                  {mainGuestOptions.map((option) => (
                    <div key={option.value} className="flex items-center gap-2">
                      <RadioGroupItem
                        value={option.value}
                        id={option.id}
                        className={customRadioClass}
                      />
                      <Label htmlFor={option.id} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="mt-4 relative">
          <h2 className="text-lg font-bold">Enter your Information</h2>
          <p className="text-md">Make sure the information in your profile is correct.</p>
          <Button variant="outline" type="button" className=" border-none absolute right-0 top-8">
            <span className="flex gap-1">
              <Pencil />
              Edit profile
            </span>
          </Button>
        </div>
      </Card>

      <Card>
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label className="font-bold">Full Name</Label>
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input type="text" placeholder="First name*" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="middleName"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input type="text" placeholder="Middle name" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem className="flex-2">
                    <FormControl>
                      <Input type="text" placeholder="Last name*" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="flex gap-4 w-full justify-between">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel className="font-medium">Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="flex-2">
                  <FormLabel className="font-medium">Phone Number</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="764378888888" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>
    </Form>
  );
}
