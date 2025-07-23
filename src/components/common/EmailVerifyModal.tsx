import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { verifyEmailChange } from '@/services/auth';
import { getCurrentUser } from '@/lib/auth';
import { useToast } from '@/components/ui/use-toast'; // ✅ dùng ShadCN toast

const schema = z.object({
  code: z
    .string()
    .length(6, 'Code must be 6 digits')
    .regex(/^\d+$/, 'Code must be numeric'),
});

type FormData = z.infer<typeof schema>;

type EmailVerifyDialogProps = {
  email: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onVerifySuccess: () => void;
};

export const EmailVerifyModal: React.FC<EmailVerifyDialogProps> = ({
  email,
  open,
  onOpenChange,
  onVerifySuccess,
}) => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const user = getCurrentUser();
  const { toast } = useToast(); // ✅ thêm hook toast

  const onSubmit = async (data: FormData) => {
    try {
      await verifyEmailChange({
        userId: user?.id,
        newEmail: email,
        otp: parseInt(data.code, 10),
      });

      toast({
        title: 'Email updated',
        description: 'Your email has been successfully updated.',
      });

      onVerifySuccess();
      onOpenChange(false);
    } catch (error: any) {
      console.error('Failed to verify email:', error);
      toast({
        title: 'Verification failed',
        description: 'Please check the code and try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-green-900">Email Verification</DialogTitle>
        </DialogHeader>
        <p className="text-sm">
          We’ve sent a verification code to <strong>{email}</strong>
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Verification Code</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter 6-digit code" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Verify Code
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
