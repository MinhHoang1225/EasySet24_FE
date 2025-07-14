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
  <Button variant="profile" className="flex items-center justify-between w-full px-4 py-3">
    <span className="flex items-center gap-3">
      <Icon className="w-5 h-5" />
      {label}
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </span>
  </Button>
);

export default function CustomerProfile() {
  const user = getCurrentUser();
  return (
    <>
      {' '}
      <Card className="flex items-center justify-center gap-4">
        <img src={avatar} alt="avatar" className="object-cover w-10 h-10 rounded-full" />
        <CardContent className="p-0">
          <p className="text-sm text-muted-foreground">
            {user?.email ? user.email.slice(0, 12) + (user.email.length > 12 ? '...' : '') : ''}
          </p>
        </CardContent>
      </Card>
      <div className="flex flex-col mt-4 divide-y divide-gray-200">
        {menuItems.map((item) => (
          <MenuItem key={item.label} {...item} />
        ))}
      </div>
      <Button variant="profile" className="text-root-primary-500 hover:text-white" type="button">
        <span className="flex gap-3 font-semibold">
          <LogOut className="w-5 h-5" />

          <label htmlFor="">Sign out</label>
        </span>
      </Button>
    </>
  );
}
