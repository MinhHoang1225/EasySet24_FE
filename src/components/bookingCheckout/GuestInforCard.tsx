import React from "react";
import { Controller } from "react-hook-form";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { getCurrentUser } from "@/lib/auth";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  RadioGroup,
  RadioGroupItem,
  customRadioClass,
} from "../ui/radio-group";

interface GuestInfoCardProps {
  register: any;
  control: any;
  errors: any;
}

const GuestInfoCard: React.FC<GuestInfoCardProps> = ({
  register,
  control,
  errors,
}) => {
  const user = getCurrentUser();

  return (
    <div className="space-y-6">
      <Card className="p-4 flex flex-col gap-4 relative">
        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <img
              src={user?.avatar}
              alt="avatar"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">
                {user?.email.length > 15
                  ? user.email.slice(0, 15) + "..."
                  : user.email}
              </p>
            </div>
          </div>
          <Button variant="outline" type="button" className="w-48 justify-between">
            <span className="flex items-center gap-1">
              Booking history <ChevronRight className="h-4 w-4" />
            </span>
          </Button>
        </div>
        <div className="mt-4 flex gap-2">
          <p className="font-semibold text-md mb-2">Who are you booking for?</p>
          <Controller
            control={control}
            name="mainGuest"
            defaultValue="self"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="flex flex-row items-center gap-4"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value="self"
                    id="mainGuest"
                    className={customRadioClass}
                  />
                  <Label htmlFor="mainGuest" className="text-xs">
                    I am the main guest
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value="someoneElse"
                    id="someoneElse"
                    className={customRadioClass}
                  />
                  <Label htmlFor="someoneElse" className="text-xs">
                    Booking is for someone else
                  </Label>
                </div>
              </RadioGroup>
            )}
          />
        </div>

        <div className="mt-6 relative">
          <h2 className="text-lg font-medium">Enter your Information</h2>
          <p className="text-md text-muted-foreground">
            Make sure the information in your profile is correct.
          </p>
          <Button variant="outline" type="button" className="absolute right-0 top-0">
            Edit profile
          </Button>
        </div>
      </Card>

      <Card className="mt-4">
        <CardHeader className="p-2 text-lg font-semibold">Guest Information</CardHeader>
        <CardContent className="flex flex-col gap-4">
          {/* Full Name */}
          <div>
            <Label>Full Name</Label>
            <div className="flex gap-4">
              <div className="flex flex-col">
                <Input
                  {...register("name")}
                  placeholder="First name" value={user?.name || ""}
                />
                <p className="text-sm text-red-500">{errors.name?.message}</p>
              </div>
              <Input {...register("middleName")} placeholder="Middle name" />
              <div className="flex flex-col">
                <Input
                  {...register("lastName")}
                  placeholder="Last name"
                />
                <p className="text-sm text-red-500">{errors.lastName?.message}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col">
              <Label>Email</Label>
              <Input
                {...register("email", {
                  pattern: {
                    value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "Invalid email format",
                  },
                })}
                placeholder="Email" value={user?.email || ""}
              />
              <p className="text-sm text-red-500">{errors.email?.message}</p>
            </div>

            <div className="flex flex-col">
              <Label>Phone</Label>
              <Input
                {...register("phone", {
                  required: "Phone is required",
                  pattern: {
                    value: /^[0-9]{9,12}$/,
                    message: "Phone must be 9-12 digits",
                  },
                })}
                placeholder="Phone"
              />
              <p className="text-sm text-red-500">{errors.phone?.message}</p>
            </div>
          </div>

          <div className="text-sm">
            <p className="font-bold">If You Need Assistance</p>
            <p>Choose an option based on physical disability accordingly.</p>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col">
              <Controller
                control={control}
                name="assistance"
                defaultValue="none"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Assistance option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Not Provided</SelectItem>
                      <SelectItem value="wheelchair">Wheelchair Assistance</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              <p className="text-sm text-red-500">{errors.assistance?.message}</p>
            </div>

            <div className="flex flex-col">
              <Input
                {...register("region", { required: "Region is required" })}
                placeholder="Region / Country"
                className="w-[180px]"
              />
              <p className="text-sm text-red-500">{errors.region?.message}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuestInfoCard;
