import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
  href: string;
}

const menuItems: MenuItemProps[] = [
  { icon: User, label: 'My Account', href: '/user/profile' },
  { icon: CreditCard, label: 'Payments', href: '/user/payment/:booking_id' },
  { icon: Settings, label: 'Settings', href: '/user/settings' },
  { icon: HelpCircle, label: 'Support', href: '/support' },
];

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label, href }) => (
  <a
    href={href}
    className="flex items-center justify-between w-full px-4 py-3 text-black border-b hover:bg-[#07689F] hover:text-white transition-colors duration-200 text-sm"
  >
    <span className="flex items-center gap-3">
      <Icon className="w-5 h-5" />
      {label}
    </span>
    <ChevronRight className="w-4 h-4" />
  </a>
);

export default function CustomerProfile() {
  const user = getCurrentUser();

  return (
    <Card className="w-full max-w-xs sm:max-w-sm md:w-[250px] rounded-none overflow-visible mx-auto">
      {/* Avatar + Email */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <img
          src="./public/assets/images/avatar.png"
          alt="avatar"
          className="object-cover w-12 h-12 rounded-full"
        />
        <p className="text-sm font-medium text-gray-700 break-all">
          {user?.email || 'Anna carina@gmail.com'}
        </p>
      </div>

      <div className="border-t" />

      {/* Menu items */}
      <div className="flex flex-col">
        {menuItems.map((item) => (
          <MenuItem key={item.label} {...item} />
        ))}
      </div>

      <div className="border-t" />

      {/* Sign out */}
      <a
        href="/logout"
        className="w-full px-4 py-3 text-[#07689F] hover:bg-[#07689F] hover:text-white flex items-center gap-3 text-sm font-semibold transition-colors duration-200"
      >
        <LogOut className="w-5 h-5" />
        <span>Sign Out</span>
      </a>
    </Card>
  );
}
