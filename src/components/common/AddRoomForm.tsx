import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RoomStatus, RoomType } from '@/constants/rooms';
import { z } from 'zod';
import { X } from 'lucide-react';

const formSchema = z.object({
  number: z.string().min(1, 'Room number is required'),
  status: z.string({ required_error: 'Select room type' }),
  price: z.number({ required_error: 'Please enter price' }),
  description: z.string().max(500).optional(),
  amenities: z.string().optional(),
  room_type_id: z.number({ required_error: 'Select room type' }),
  floor_id: z.number({ required_error: 'Select floor' }),
  images: z.any().optional(),
  image_urls: z.array(z.string()).optional(),
});

export type FormValues = z.infer<typeof formSchema>;

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (room: FormValues) => void;
  initialValues?: FormValues;
};

export default function AddRoomForm({ open, onClose, onSave, initialValues }: Props) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      number: '',
      status: 'available',
      price: 0,
      description: '',
      room_type_id: 1,
      floor_id: 1,
      amenities: '',
      image_urls: [],
    },
  });

  const [showClear, setShowClear] = useState(false);

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues);
      setShowClear(initialValues.number?.length > 0);
    }
  }, [initialValues, form]);

  const onSubmit = (data: FormValues) => {
    onSave(data);
    onClose();
  };

  const imageUrls = form.watch('image_urls') || [];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Room number */}
              <FormField
                control={form.control}
                name="number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Room number</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder="Enter room number"
                          {...field}
                          disabled={!!initialValues}
                          onChange={(e) => {
                            field.onChange(e.target.value);
                            setShowClear(e.target.value.length > 0);
                          }}
                        />
                        {showClear && !initialValues && (
                          <Button
                            type="button"
                            className="absolute -translate-y-1/2 right-2 top-1/2 text-adminLayout-grey-400 hover:text-adminLayout-red-500"
                            onClick={() => {
                              field.onChange('');
                              setShowClear(false);
                            }}
                          >
                            <X className="w-5 h-5" />
                          </Button>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Amenities */}
              <FormField
                control={form.control}
                name="amenities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amenities</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. TV, Wifi, AC" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="room_type_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Room type</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter room type ID"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Status */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <FormControl>
                      <select className="w-full px-3 py-2 text-sm border rounded-md" {...field}>
                        {Object.values(RoomStatus).map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Floor ID */}
              <FormField
                control={form.control}
                name="floor_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Floor</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        placeholder="Enter floor ID"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Price */}
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        step={100000}
                        placeholder="Enter price"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Image Upload */}
            <FormField
              control={form.control}
              name="images"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Images</FormLabel>
                  <FormControl>
                    <>
                      <Input
                        type="file"
                        multiple
                        onChange={(e) => {
                          const files = e.target.files;
                          if (!files) return;
                          const urls = Array.from(files).map((file) => URL.createObjectURL(file));
                          form.setValue('image_urls', urls);
                          field.onChange(files);
                        }}
                      />
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {imageUrls.map((url, index) => (
                          <img
                            key={index}
                            src={url}
                            alt={`Image ${index}`}
                            className="w-20 h-20 object-cover rounded"
                          />
                        ))}
                      </div>
                    </>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter a description..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Footer */}
            <DialogFooter className="pt-4 gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                className="px-6 py-2 rounded-md text-adminLayout-primary-500 hover:text-adminLayout-primary-600"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="px-6 py-2 text-white rounded-md bg-adminLayout-primary-500 hover:bg-adminLayout-primary-600"
              >
                {initialValues ? 'Update' : 'Save'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
