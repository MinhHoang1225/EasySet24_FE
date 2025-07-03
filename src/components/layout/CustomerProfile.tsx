import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import avatar from '@/assets/images/avatar.png';
import {
  User,
  CreditCard,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label }) => (
  <Button variant="profile">
    <div className="grid grid-cols-3">
      <Icon className="h-18 w-18" />
      <span>{label}</span>
      <ChevronRight className="h-4 w-4 text-muted-foreground mx-7" />
    </div>
  </Button>
);

export default function CustomerProfile() {
  return (
    <div className="w-full max-w-md rounded-xl p-4">
      <Card className="flex items-center gap-4 p-4">
        <img src={avatar} alt="avatar" className="h-10 w-10 rounded-full object-cover" />
        <CardContent className="p-0">
          <p className="text-sm text-muted-foreground">annacarinna@gmail.com</p>
        </CardContent>
      </Card>

      <Separator className="my-4 h-px bg-gray-300" />

      <div className="flex flex-col self-start">
        <MenuItem icon={User} label="My account" />
        <Separator className="my-4 h-px bg-gray-200" />

        <MenuItem icon={CreditCard} label="Payment" />
        <Separator className="my-4 h-px bg-gray-200" />

        <MenuItem icon={Settings} label="Setting" />
        <Separator className="my-4 h-px bg-gray-200" />

        <MenuItem icon={HelpCircle} label="Help" />
        <Separator className="my-4 h-px bg-gray-200" />
      </div>
      <Button variant="profile">
        <div className="grid grid-cols-4 text-root-primary-500 hover:text-white ">
          <LogOut className="mr-3 h-5 w-5" />
          <span className="font-semibold">Sign Out</span>
        </div>
      </Button>
    </div>
  );
}
