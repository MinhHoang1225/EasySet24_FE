import React from 'react';
import Input from '../components/common/Input';
import loginImg from '../assets/images/login-img.png';

export default function LoginForm(){
    return (
        <div className="my-[100px] mx-[180px] p-8 rounded-xl bg-gray-200 border-2 space-y-4">
          <div className="flex justify-center gap-[70px] p-[70px]">
            <div>
              <img src={loginImg} alt="Login illustration" />
            </div>

            <div className="pt-[70px] w-[500px] space-y-6">
              <h1 className="text-[30px] font-bold">Login</h1>
              <p className="text-[14px] text-gray-500">
                Login to access your Easyset24 account
              </p>

              <Input
                label="Email"
                id="email"
                type="email"
                placeholder="Enter your email"
              />

              <Input
                label="Password"
                id="password"
                type="password"
                placeholder="******"
              />

              <div className="flex justify-between text-[14px] text-gray-500">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>
                <a href="#" className="hover:underline text-blue-500">Forgot Password?</a>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Login
              </button>

              <p className="text-center text-[12px] text-gray-500">
                Don't have an account in <span className="font-semibold">EasySet24</span> yet?{" "}
                <a href="#" className="text-blue-500 hover:underline">Register !</a>
              </p>
            </div>
          </div>
        </div>

    )
}

