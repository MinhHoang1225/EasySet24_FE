import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Button } from '../../components/ui/button';
import { Calendar } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
const Dashboard: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60 * 1000); 

    return () => clearInterval(interval);
  }, []);

  const formattedDate = format(currentDate, 'EEEE, MMMM d, yyyy'); // e.g. "Friday, July 14, 2025"

const data = [
  { name: 'May', value: 40 },
  { name: 'Jun', value: 60 },
  { name: 'Jul', value: 80 },
  { name: 'Aug', value: 50 },
  { name: 'Sep', value: 100 },
  { name: 'Oct', value: 85 },
  { name: 'Nov', value: 90 },
  { name: 'Dec', value: 80 },
  { name: 'Jan', value: 90 },
  { name: 'Feb', value: 30 },
];

  return (
    <div>
    {/* Header */}
      <div className="px-6 pb-3 flex items-center justify-between w-full bg-white">
        <div className="flex-1"></div>
          <div className="text-center flex-1 text-sm text-adminLayout-grey-600">
            {formattedDate}
          </div>
          <div className="flex-1 flex justify-end">
            <Button type='button' className="create-button text-sm bg-adminLayout-primary-500 text-white">Create Booking</Button>
          </div>
      </div>
      {/* Content */}
      <div className="bg-adminLayout-dashboard-50">

        {/* Overview */}
          <div className="dashboard-ov bg-white m-5 p-6 space-y-5 rounded-lg ">
            <h1 className='text-adminLayout-dashboard-100 text-xl'>Overview</h1>
            <div className='flex justify-between'>
              <div>
              <div className='text-adminLayout-dashboard-400'>Today's</div>
              <div className='flex items-center gap-2'>
                <div className='text-adminLayout-dashboard-600'>Check-in</div>
                <h1 className='text-2xl text-adminLayout-primary-600 font-semibold pb-1'>23</h1>
              </div>
            </div>
            <div>
              <div className='text-adminLayout-dashboard-400'>Today's</div>
              <div className='flex items-center gap-2'>
                <div className='text-adminLayout-dashboard-600'>Check-out</div>
                <h1 className='text-2xl text-adminLayout-primary-600 font-semibold pb-1'>23</h1>
              </div>
            </div>
            <div>
              <div className='text-adminLayout-dashboard-400'>Total</div>
              <div className='flex items-center gap-2'>
                <div className='text-adminLayout-dashboard-600'>Available room</div>
                <h1 className='text-2xl text-adminLayout-primary-600 font-semibold pb-1'>23</h1>
              </div>
            </div>
            <div>
              <div className='text-adminLayout-dashboard-400'>Total</div>
              <div className='flex items-center gap-2'>
                <div className='text-adminLayout-dashboard-600'>Occupied room</div>
                <h1 className='text-2xl text-adminLayout-primary-600 font-semibold pb-1'>23</h1>
              </div>
            </div>
            </div>
          </div>
          {/* Rooms */}
          <div className=" bg-white m-5 p-6 space-y-5 rounded-lg ">
            <h1 className='text-adminLayout-dashboard-100 text-xl'>Rooms</h1>
            <div className='flex justify-between'>
              <div>
                <div className='rounded-lg border p-4 w-[250px]'>
                  <div className="text-xs bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200 w-12 text-center rounded">2 deal</div>
                  <div className="text-adminLayout-dashboard-600 text-base">VIP</div>
                  <div className=""><span className='text-2xl font-semibold'>2</span>/30</div>
                  <div className=""><span className='text-adminLayout-primary-600 font-semibold text-2xl'>$568</span> / day</div>
                </div>
              </div>
              <div>
                <div className='rounded-lg border p-4 w-[250px]'>
                  <div className="text-xs bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200 w-12 text-center rounded">2 deal</div>
                  <div className="text-adminLayout-dashboard-600 text-base">VIP</div>
                  <div className=""><span className='text-2xl font-semibold'>2</span>/30</div>
                  <div className=""><span className='text-adminLayout-primary-600 font-semibold text-2xl'>$568</span> / day</div>
                </div>
              </div>
              <div>
                <div className='rounded-lg border p-4 w-[250px]'>
                  <div className="text-xs bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200 w-12 text-center rounded">2 deal</div>
                  <div className="text-adminLayout-dashboard-600 text-base">VIP</div>
                  <div className=""><span className='text-2xl font-semibold'>2</span>/30</div>
                  <div className=""><span className='text-adminLayout-primary-600 font-semibold text-2xl'>$568</span> / day</div>
                </div>
              </div>
              <div>
                <div className='rounded-lg border p-4 w-[250px]'>
                  <div className="text-xs bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200 w-12 text-center rounded">2 deal</div>
                  <div className="text-adminLayout-dashboard-600 text-base">VIP</div>
                  <div className=""><span className='text-2xl font-semibold'>2</span>/30</div>
                  <div className=""><span className='text-adminLayout-primary-600 font-semibold text-2xl'>$568</span> / day</div>
                </div>
              </div>
            </div>
          </div>

          {/* Room status */}
          <div className="grid grid-cols-3 gap-4 m-5">
            <div className='col-span-2'>
              <div className="bg-white p-6 rounded-lg col-span-2 h-[250px]">
              <div className="text-adminLayout-dashboard-100 text-xl">Room status</div>
              <div className="grid grid-cols-2 gap-y-2 text-base text-adminLayout-dashboard-600 pt-5 gap-6 ">
                <div className="grid grid-cols-2 py-4">
                  <span>Occupied rooms</span>
                  <span className="text-center">104</span>
                </div>
                <div className="grid grid-cols-2 py-4">
                  <span>Available rooms</span>
                  <span className="text-center">20</span>
                </div>
                <div className="grid grid-cols-2 py-4">
                  <span>Booked rooms</span>
                  <span className="text-center">100</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg h-[300px] mt-4">
              <div className="flex justify-between">
                <h2 className="text-adminLayout-dashboard-100 text-xl mb-4">Occupancy Statistics</h2>
                <Button className=' bg-white rounded-lg border border-adminLayout-dashboard-400 text-adminLayout-dashboard-500'>
                  <div className='flex gap-2 items-center'>
                    <Calendar/>
                    <span>Monthly</span>
                  </div>
                  
                </Button>
              </div>
                
                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
          </div>
            

          <div className="bg-white p-6 rounded-lg col-span-1 h-[325px] space-y-2">
            <div className="text-adminLayout-dashboard-100 text-xl pb-3">Customers feedback</div>
              <div className="border-b">
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>Mark</span>
                  <span className="text-gray-500 ">A201</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Food could be better.</p>
              </div>
              <div className="border-b py-5">
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>Mark</span>
                  <span className="text-gray-500 ">A201</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Food could be better.</p>
              </div>
              <div className="border-b py-5">
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>Mark</span>
                  <span className="text-gray-500 ">A201</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Food could be better.</p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
