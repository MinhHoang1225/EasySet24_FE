import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { getCurrentUser } from '@/lib/auth';
import { requestEmailChange } from '@/services/auth';
import { EmailVerifyModal } from './EmailVerifyModal';
import { useState } from 'react';
import { useToast } from '@/components/ui/use-toast'; // ✅ thay react-hot-toast

const EmailSchema = z.object({
  currentEmail: z.string().email('Invalid current email'),
  newEmail: z
    .string()
    .email('Invalid new email')
    .refine((val) => val !== '', { message: 'New email is required' }),
});

type EmailFormValues = z.infer<typeof EmailSchema>;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const EmailRequestModal = ({ open, onOpenChange }: Props) => {
  const user = getCurrentUser();

  const [isEmailVerifyModalOpen, setIsEmailVerifyModalOpen] = useState(false);
  const [pendingEmail, setPendingEmail] = useState<string>('');
  const { toast } = useToast(); // ✅ dùng toast từ shadcn

  const form = useForm<EmailFormValues>({
    resolver: zodResolver(EmailSchema),
    defaultValues: {
      currentEmail: user?.email || '',
      newEmail: '',
    },
  });

  const handleSubmit = async (values: EmailFormValues) => {
    try {
      await requestEmailChange({ userId: user.id, ...values });

      toast({
        title: 'Verification Sent',
        description: 'A verification code has been sent to your new email.',
      });

      setPendingEmail(values.newEmail);
      setIsEmailVerifyModalOpen(true);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to send verification email.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Email Setting</DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="currentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your@email.com" {...field} disabled />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="newEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Email</FormLabel>
                    <FormControl>
                      <Input placeholder="new@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Send Verification
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <EmailVerifyModal
        open={isEmailVerifyModalOpen}
        onOpenChange={setIsEmailVerifyModalOpen}
        email={pendingEmail}
        onVerifySuccess={() => {
          setIsEmailVerifyModalOpen(false);
          onOpenChange(false);
          form.reset();
        }}
      />
    </>
  );
};
