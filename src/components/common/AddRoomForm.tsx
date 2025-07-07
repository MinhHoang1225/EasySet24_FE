import React, { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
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
import { RoomStatus, BED_TYPES } from '@/constants';
import { z } from 'zod';

const formSchema = z.object({
  room_id: z.number().optional(), 
  number: z.string().min(1, 'Required').max(10, 'Max 10 characters'),
  bed: z.enum(['Single bed', 'Double bed', 'VIP'], {
    errorMap: () => ({ message: 'Select a valid bed type' }),
  }),
  floor: z.string().regex(/^Floor - \d+$/, 'Format: Floor - N'),
  facilities: z.string().optional(),
  description: z.string().max(500, 'Max 500 characters').optional(),
  status: z.nativeEnum(RoomStatus, {
    errorMap: () => ({ message: 'Select status' }),
  }),
  images: z.any().optional(),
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
      room_id: undefined,
      number: '',
      bed: 'Single bed',
      floor: '',
      facilities: '',
      description: '',
      status: RoomStatus.AVAILABLE,
      images: null,
    },
  });

  useEffect(() => {
    form.reset(
      initialValues || {
        room_id: undefined,
        number: '',
        bed: 'Single bed',
        floor: '',
        facilities: '',
        description: '',
        status: RoomStatus.AVAILABLE,
        images: null,
      }
    );
  }, [initialValues, form]);

  const onSubmit = (data: FormValues) => {
    onSave(data);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{initialValues ? 'Edit Room' : 'Add New Room'}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Room number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter room number" {...field} disabled={!!initialValues} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="facilities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amenities</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter amenities" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bed type</FormLabel>
                    <FormControl>
                      <select className="w-full border rounded-md px-3 py-2 text-sm" {...field}>
                        {BED_TYPES.map((bed) => (
                          <option key={bed.value} value={bed.value}>
                            {bed.label}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <FormControl>
                      <select className="w-full border rounded-md px-3 py-2 text-sm" {...field}>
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

              <FormField
                control={form.control}
                name="floor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Floor</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Floor - 2" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Images</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-2">
                        <Input type="file" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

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

            <DialogFooter className="pt-4 gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                className="text-adminLayout-primary-500 hover:text-adminLayout-primary-600 px-6 py-2 rounded-md"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-adminLayout-primary-500 hover:bg-adminLayout-primary-600 text-white px-6 py-2 rounded-md"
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