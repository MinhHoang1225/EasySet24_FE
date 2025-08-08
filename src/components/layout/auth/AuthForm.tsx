import Header from '@/components/layout/Header';
import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className='bg-root-gray-100'>
      <div className="pl-36 pt-4 border-b-2 border-gray-300 pb-2">
        <a href="/home"><img src="./public/assets/images/logo.png" alt="Logo" /></a>
      </div>
      <div className="py-24 px-44">
        <div className="flex lg:p-16 md:p-12 p-8 gap-10 bg-root-gray-200 rounded-2xl border border-root-gray-400">
          <div className="pl-12 lg:w-1/2 flex justify-center items-center">
            <img
              src="./public/assets/images/login-img.png"
              alt="Auth illustration"
              className="w-full"
            />
          </div>
          <div className="w-full md:w-1/2">{children}</div>
        </div>
      </div>
    </div>
  );
}
