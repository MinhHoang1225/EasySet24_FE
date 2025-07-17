import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import CustomerProfile from '@/components/layout/CustomerProfile';
import { getCurrentUser, getAccessToken } from '@/lib/auth';

const Header: React.FC = () => {
  const user = getCurrentUser();
  const token = getAccessToken();
  console.log('Header - Token:', token, 'User:', user);
  return (
    <header className="shadow-sm bg-neutral-100">
      <nav className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl md:h-66 md:px-10">
        <NavLink to="/" aria-label="Home">
          <img
            src="./public/assets/images/logo.png"
            alt="EasyStay24 Logo"
            className="w-auto h-12 md:h-66 md:w-91"
          />
        </NavLink>

        {token ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-3 cursor-pointer focus:outline-none"
                aria-haspopup="menu"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage
                    src={user?.avatarUrl || './public/assets/images/avatar.png'}
                    alt={user?.name || 'User'}
                  />
                  <AvatarFallback>{user?.name?.[0] ?? 'U'}</AvatarFallback>
                </Avatar>
                <div className="text-sm leading-tight text-left">
                  <p className="font-bold text-root-primary-600">Your account</p>
                  <p className="text-root-primary-500">{user?.name || 'User'}</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-0 mt-2 w-100 me-10">
              <CustomerProfile />
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="outline" className="px-16 py-2 text-base">
                Sign in
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" className="px-16 py-2 text-base">
                Register
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
