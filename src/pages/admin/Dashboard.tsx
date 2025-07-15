import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Button } from '../../components/ui/button';
import { Calendar } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const overviewData = [
  { title: "Today's", label: 'Check-in', value: 23 },
  { title: "Today's", label: 'Check-out', value: 23 },
  { title: 'Total', label: 'Available room', value: 23 },
  { title: 'Total', label: 'Occupied room', value: 23 },
];

const roomBoxData = [
  { deals: '2 deal', type: 'VIP', current: 2, total: 30, price: 568 },
  { deals: '2 deal', type: 'VIP', current: 2, total: 30, price: 568 },
  { deals: '2 deal', type: 'VIP', current: 2, total: 30, price: 568 },
  { deals: '2 deal', type: 'VIP', current: 2, total: 30, price: 568 },
];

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

const roomStatusData = [
  { label: 'Occupied rooms', value: 104 },
  { label: 'Available rooms', value: 20 },
  { label: 'Booked rooms', value: 100 },
];

const Dashboard: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = format(currentDate, 'EEEE, MMMM d, yyyy');

  return (
    <div>
      <div className="px-6 pb-3 flex items-center justify-between w-full bg-white">
        <div className="flex-1"></div>
        <div className="text-center flex-1 text-sm text-adminLayout-grey-600">
          {formattedDate}
        </div>
        <div className="flex-1 flex justify-end">
          <Button className="create-button text-sm bg-adminLayout-primary-500 text-white">Create Booking</Button>
        </div>
      </div>

      <div className="bg-adminLayout-dashboard-50">

        <div className="bg-white m-5 p-6 space-y-5 rounded-lg">
          <h1 className='text-adminLayout-dashboard-100 text-xl'>Overview</h1>
          <div className='flex justify-between'>
            {overviewData.map((item, index) => (
              <div key={index}>
                <div className='text-adminLayout-dashboard-400'>{item.title}</div>
                <div className='flex items-center gap-2'>
                  <div className='text-adminLayout-dashboard-600'>{item.label}</div>
                  <h1 className='text-2xl text-adminLayout-primary-600 font-semibold pb-1'>{item.value}</h1>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white m-5 p-6 space-y-5 rounded-lg">
          <h1 className='text-adminLayout-dashboard-100 text-xl'>Rooms</h1>
          <div className='flex justify-between'>
            {roomBoxData.map((room, index) => (
              <div key={index}>
                <div className='rounded-lg border p-4 w-[250px]'>
                  <div className="text-xs bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200 w-12 text-center rounded">{room.deals}</div>
                  <div className="text-adminLayout-dashboard-600 text-base">{room.type}</div>
                  <div><span className='text-2xl font-semibold'>{room.current}</span>/{room.total}</div>
                  <div><span className='text-adminLayout-primary-600 font-semibold text-2xl'>${room.price}</span> / day</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 m-5">
          <div className='col-span-2'>
            <div className="bg-white p-6 rounded-lg h-[250px]">
              <div className="text-adminLayout-dashboard-100 text-xl">Room status</div>
              <div className="grid grid-cols-2 gap-y-2 text-base text-adminLayout-dashboard-600 pt-5 gap-6">
                {roomStatusData.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 py-4">
                    <span>{item.label}</span>
                    <span className="text-center">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg h-[300px] mt-4">
              <div className="flex justify-between">
                <h2 className="text-adminLayout-dashboard-100 text-xl mb-4">Occupancy Statistics</h2>
                <Button className='bg-white rounded-lg border border-adminLayout-dashboard-400 text-adminLayout-dashboard-500'>
                  <div className='flex gap-2 items-center'>
                    <Calendar />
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
            {[1, 2, 3].map((_, index) => (
              <div key={index} className={`border-b ${index > 0 ? 'py-5' : ''}`}>
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>Mark</span>
                  <span className="text-gray-500">A201</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Food could be better.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
