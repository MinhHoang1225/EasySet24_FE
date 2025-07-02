import { Search, Bell } from 'lucide-react';
import avatarAdmin from '../../../assets/images/avatar-admin.png'

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 bg-white">
      <div className="relative w-1/3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-adminLayout-grey-400" />
        <input
          type="text"
          placeholder="Search for rooms and offers"
          className="pl-10 pr-4 py-2 border border-adminLayout-grey-300 rounded-md w-full bg-adminLayout-grey-50 focus:outline-none focus:ring focus:border-blue-300"
        />
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative">
          <Bell className="w-6 h-6 text-adminLayout-grey-600 hover:text-adminLayout-primary-600" />
        </button>
        <div className="w-9 h-9 bg-adminLayout-grey-300 rounded-full overflow-hidden">
          <img src={avatarAdmin} alt="avatar" />
        </div>
      </div>
    </header>
  );
}
