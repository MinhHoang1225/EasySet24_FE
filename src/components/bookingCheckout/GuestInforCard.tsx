import React from 'react';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem, customRadioClass } from '../ui/radio-group';
import { getCurrentUser } from '@/lib/auth';
import { BookingFormValues } from '@/pages/user/BookingCheckout';
import { Button } from '../ui/button';
import { ChevronRight } from 'lucide-react';

interface GuestInfoCardProps {
  form: UseFormReturn<BookingFormValues>;
}

export default function GuestInfoCard({ form }: GuestInfoCardProps) {
  const user = getCurrentUser();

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

  return (
    <Form {...form}>
      <Card className="p-4 flex flex-col gap-4 relative">
        <div className="flex justify-between items-start">
          <div className="flex gap-2 items-center">
            <img src={user?.avatar} alt="avatar" className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" type="button" className="justify-between">
            <span className="flex items-center gap-1">
              Booking history <ChevronRight className="h-4 w-4" />
            </span>
          </Button>
        </div>
        <FormField
          control={form.control}
          name="mainGuest"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center">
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
          <Button variant="outline" type="button" className=" border-none absolute right-4 top-8">
            Edit profile
          </Button>
        </div>
      </Card>

      <Card>
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label className="font-bold">Full Name</Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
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
                  <FormItem>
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
                  <FormItem>
                    <FormControl>
                      <Input type="text" placeholder="Last name*" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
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
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="099999999" {...field} className="text-sm" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div>
            <p className="font-bold">If you need assistance</p>
            <p className="text-sm">Choose an option based on physical disability.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="assistance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assistance</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose assistance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NotProvided">Not Provided</SelectItem>
                        <SelectItem value="wheelchair">Wheelchair Assistance</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="region"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Region/Contry</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="Country*" {...field} />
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
