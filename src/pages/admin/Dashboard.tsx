import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Button } from '../../components/ui/button';
import { Calendar } from "lucide-react";
import { DashboardStatus, DashboardDeal } from '@/types/admin';
import { getDashboardStatus, getDashboardDeals} from '@/services/admin';
import { OverviewType, OverviewTitle, RoomType } from '@/constants/enums';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';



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



const Dashboard: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = format(currentDate, 'EEEE, MMMM d, yyyy');

  const [status, setStatus] = useState<DashboardStatus | null>(null);
  const [deals, setDeals] = useState<DashboardDeal[]>([]);
    useEffect(() => {
      const fetchStatus = async () => {
        try {
          const data = await getDashboardStatus();
          setStatus(data);
        } catch (error) {
          console.error('Error fetching dashboard status:', error);
        }
      };
      fetchStatus();
    }, []);

    useEffect(() => {
      const fetchDeals = async () => {
        try {
          const data = await getDashboardDeals();
          setDeals(data);
        } catch (error) {
          console.error('Error fetching dashboard deals:', error);
        }
      };
      fetchDeals();
    }, []);
  

    const overviewData = status ? [
      { title: OverviewTitle.TODAY, label: OverviewType.CHECK_IN, value: status.check_in_today ?? 0 },
      { title: OverviewTitle.TODAY, label: OverviewType.CHECK_OUT, value: status.check_out_today ?? 0 },
      { title: OverviewTitle.TOTAL, label: OverviewType.AVAILABLE_ROOM, value: status.available_room_count ?? 0 },
      { title: OverviewTitle.TOTAL, label: OverviewType.OCCUPIED_ROOM, value: status.occupied_room_count ?? 0 },
    ] : [];

    const roomStatusData = status ?[
      { label: OverviewType.AVAILABLE_ROOM, value: status.available_room_count ?? 0},
      { label: OverviewType.OCCUPIED_ROOM, value: status.occupied_room_count ?? 0 },
      { label: OverviewType.BOOKED_ROOM, value: status.booked_room_count ?? 0 },
    ] : [];

    const roomBoxData = deals.map((item) => ({
      deals: `${item.total_deals} deal${item.total_deals > 1 ? 's' : ''}`,
      type: item.room_type_name as RoomType, 
      current: Number(item.used_rooms),
      total: Number(item.total_rooms),
      price: Number(item.default_price),
    }));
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
                <div className='rounded-lg border p-4 w-[320px]'>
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
