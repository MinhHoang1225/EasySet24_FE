import { NavLink } from 'react-router-dom';
import logo from '../../../assets/images/logo.png';
import { House, Copy, NotebookPen, Bookmark, Tag, CircleDollarSign } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: House },
    { to: '/admin/front-desk', label: 'Front Desk', icon: NotebookPen },
    { to: '/admin/guests', label: 'Guests', icon: Copy },
    { to: '/admin/rooms', label: 'Rooms', icon: Bookmark },
    { to: '/admin/deals', label: 'Deals', icon: Tag },
    { to: '/admin/rate', label: 'Rate', icon: CircleDollarSign },
  ];

  return (
    <aside className="bg-white h-full p-6 font-medium">
      <div className="mb-8">
        <img src={logo} alt="Logo" className="h-10" />
      </div>
      <nav className="space-y-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-md
              ${isActive 
                  ? 'bg-blue-50 text-blue-600 font-medium' 
                  : 'text-gray-700 hover:text-blue-600'}`
            }
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
