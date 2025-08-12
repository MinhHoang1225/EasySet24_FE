import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  User,
  CreditCard,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  type LucideIcon,
  Notebook,
  Heart,
} from "lucide-react";
import { getUser } from "@/services/profile";
import { API_URL } from "@/constants/api";
import { removeAuthData } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
  href: string;
}

interface ApiUser {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar_url?: string;
}

const menuItems: MenuItemProps[] = [
  { icon: User, label: "My Account", href: "/user/profile" },
  { icon: Notebook, label: "Booking History", href: "/user/bookingHistories" },
  { icon: Heart, label: "Favorite Rooms", href: "/user/favouriteRooms" },
  { icon: Settings, label: "Settings", href: "/user/settings" },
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
  const [user, setUser] = useState<ApiUser | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const localUser =
          localStorage.getItem("user") || sessionStorage.getItem("user");
        if (!localUser) return;

        const parsed = JSON.parse(localUser);
        const userId = parsed.user_id || parsed.id;
        if (!userId) return;

        const res = await getUser(userId);
        setUser(res);
      } catch (err) {
        console.error("❌ Lỗi lấy user:", err);
      }
    };

    fetchUser();
  }, []);

  const onLogout = () => {
    removeAuthData();
    navigate("/login");
  };

  return (
    <Card className="w-full max-w-xs sm:max-w-sm md:w-[250px] rounded-none overflow-visible mx-auto">
      {/* Avatar + Email */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <img
          src={
            user?.avatar_url
              ? `${API_URL}${user.avatar_url}`
              : "/public/assets/images/avatar.png"
          }
          alt="avatar"
          className="object-cover w-12 h-12 rounded-full"
        />
        <p
          className="text-sm font-medium text-gray-700 break-all"
          title={user?.email}
        >
          {user?.email
            ? user.email.length > 19
              ? user.email.slice(0, 17) + "..."
              : user.email
            : "No email"}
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
      <button
        onClick={onLogout}
        className="w-full px-4 py-3 text-[#07689F] hover:bg-[#07689F] hover:text-white flex items-center gap-3 text-sm font-semibold transition-colors duration-200"
      >
        <LogOut className="w-5 h-5" />
        <span>Sign Out</span>
      </button>
    </Card>
  );
}
