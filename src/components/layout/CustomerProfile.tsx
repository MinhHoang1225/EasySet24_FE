import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { getCurrentUser } from '@/lib/auth';

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
}

const menuItems: MenuItemProps[] = [
  { icon: User, label: 'My account' },
  { icon: CreditCard, label: 'Payment' },
  { icon: Settings, label: 'Setting' },
  { icon: HelpCircle, label: 'Help' },
];

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label }) => (
  <Button variant="profile" className="flex w-full items-center justify-between px-4 py-3">
    <span className="flex items-center gap-3">
      <Icon className="h-5 w-5" />
      {label}
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </span>
  </Button>
);

export default function CustomerProfile() {
  const user = getCurrentUser();
  return (
    <div className="w-full max-w-md p-0">
      <Card className="flex items-center gap-4">
        <img src={avatar} alt="avatar" className="h-10 w-10 rounded-full object-cover" />
        <CardContent className="p-0">
          <p className="text-sm text-muted-foreground">
            {user?.email ? user.email.slice(0, 12) + (user.email.length > 12 ? '...' : '') : ''}
          </p>
        </CardContent>
      </Card>

      <div className="mt-4 flex flex-col divide-y divide-gray-200">
        {menuItems.map((item) => (
          <MenuItem key={item.label} {...item} />
        ))}
      </div>

      <Button variant="profile" className="text-root-primary-500 hover:text-white" type="button">
        <span className="font-semibold flex gap-3">
          <LogOut className="h-5 w-5" />

          <label htmlFor="">Sign out</label>
        </span>
      </Button>
    </div>
  );
}
