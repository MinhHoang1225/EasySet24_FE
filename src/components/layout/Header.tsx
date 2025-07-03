import React from 'react';
import { NavLink } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from '@/components/ui/dropdown-menu';
import logo from '@/assets/images/logo.png';
import avatarImg from '@/assets/images/avatar.png';
import CustomerProfile from '@/components/layout/CustomerProfile';

interface UserProps {
  name: string;
  email: string;
  avatarUrl?: string;
}

// -------------------- Header Component --------------------
const Header: React.FC<{ user: UserProps; children?: React.ReactNode }> = ({ user, children }) => (
  <header className="bg-neutral-100 shadow">
    <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-66 md:px-10">
      <NavLink to="/" aria-label="Home">
        <img src={logo} alt="Logo" className="h-12 w-auto md:h-66 md:w-91" />
      </NavLink>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="flex cursor-pointer items-center gap-3 focus:outline-none"
            aria-haspopup="menu"
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatarUrl || avatarImg} alt={user.name} />
              <AvatarFallback>{user.name?.[0] ?? 'U'}</AvatarFallback>
            </Avatar>
            <div className="text-left leading-tight text-sm">
              <p className="text-root-primary-600 font-bold">Your account</p>
              <p className="text-root-primary-500">{user.name}</p>
            </div>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mt-2 w-100 p-0 me-10">{children}</DropdownMenuContent>
      </DropdownMenu>

    </nav>
  </header>
);

//  This is default data
const user = {
  name: 'Anna Carinna',
  email: 'annacarinna@gmail.com',
  avatarUrl: avatarImg,
};

const AppHeader: React.FC = () => {
  return (
    <Header user={user}>
      <CustomerProfile />
    </Header>
  );
};

export default AppHeader;
