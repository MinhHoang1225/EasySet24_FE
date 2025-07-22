import React, { useState, useEffect, use } from 'react';
import { format } from 'date-fns';
import { Button } from '../../components/ui/button';
import { Star } from "lucide-react";
import { DashboardStatus, DashboardDeal, DashboardFeedback, DashboardChart} from '@/types/admin';
import { getDashboardStatus, getDashboardDeals, getDashboardFeedback, getDashboardTop5mostBookedRooms, getDashboardHotelFeedback} from '@/services/admin';
import { OverviewType, OverviewTitle, RoomType, Month} from '@/constants/enums';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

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
  const [feedback, setFeedback] = useState<DashboardFeedback[]>([]);
  const [hotelFeedback, setHotelFeedback] = useState<DashboardFeedback[]>([]);
  const [chart, setChart] = useState<DashboardChart[]>([]);

    useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          statusData,
          dealsData,
          feedbackData,
          chartData,
          hotelFeedbackData,
        ] = await Promise.all([
          getDashboardStatus(),
          getDashboardDeals(),
          getDashboardFeedback(),
          getDashboardTop5mostBookedRooms(),
          getDashboardHotelFeedback(), 
        ]);

        setStatus(statusData);
        setDeals(dealsData);
        setFeedback(feedbackData);
        setChart(chartData);
        setHotelFeedback(hotelFeedbackData); 
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

      fetchDashboardData();
    }, []);


    const overviewData = status ? [
      { title: OverviewTitle.TODAY, label: OverviewType.CHECK_IN, value: status.check_in_today ?? 0 },
      { title: OverviewTitle.TODAY, label: OverviewType.CHECK_OUT, value: status.check_out_today ?? 0 },
      { title: OverviewTitle.TOTAL, label: OverviewType.AVAILABLE_ROOM, value: status.available_room_count ?? 0 },
      { title: OverviewTitle.TOTAL, label: OverviewType.OCCUPIED_ROOM, value: status.occupied_room_count ?? 0 },
    ] : [];

    const roomBoxData = deals?.map((item) => ({
      deals: `${item.total_deals} deal${item.total_deals > 1 ? 's' : ''}`,
      type: item.room_type_name as RoomType, 
      current: Number(item.used_rooms),
      total: Number(item.total_rooms),
      price: Number(item.default_price),
    }));

    const data = chart?.map(item => ({
      name: item?.room_name,
      value: item?.total_bookings,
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
            {overviewData?.map((item, index) => (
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
            {roomBoxData?.map((room, index) => (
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
        <div className="grid grid-cols-5 gap-4 m-5">
          <div className='col-span-3'>
            {/* <div className="bg-white p-6 rounded-lg h-[250px]">
              <div className="text-adminLayout-dashboard-100 text-xl">Room status</div>
              <div className="grid grid-cols-2 gap-y-2 text-base text-adminLayout-dashboard-600 pt-5 gap-6">
                {roomStatusData?.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 py-4">
                    <span>{item.label}</span>
                    <span className="text-center">{item.value}</span>
                  </div>
                ))}
              </div>
            </div> */}
            <div className="bg-white p-6 rounded-lg h-[565px]">
              <div className="flex justify-between">
                <h2 className="text-adminLayout-dashboard-100 text-xl mb-4">Top 5 Most Booked Rooms</h2>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis unit="" />
                  <Tooltip formatter={(value: number) => `${value}`} />
                  <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              
              <p className='flex justify-center items-center italic text-gray-500 pt-5'>The chart shows the top 5 most booked rooms.</p>
            </div>
          </div>
        <div className='col-span-2'>
          <div className="bg-white p-6 rounded-lg col-span-1 h-[325px] space-y-2 overflow-y-auto scrollbar-thin">
            <div className="text-adminLayout-dashboard-100 text-xl pb-4">Rooms feedback</div>
            {feedback?.map((item, index) => (
              <div key={index} className={`border-b ${index > 0 ? 'py-5' : ''}`}>
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>{item.customer_name}</span>
                  <span className="text-gray-500">{item.room_name}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{item.comment}</p>
              </div>
            ))}
          </div>
          <div className="bg-white p-6 rounded-lg col-span-1 h-[225px] space-y-2 mt-4 overflow-y-auto scrollbar-thin">
            <div className="text-adminLayout-dashboard-100 text-xl pb-4">Hotel feedback</div>
            {hotelFeedback?.map((item, index) => (
              <div key={index} className={`border-b ${index > 0 ? 'py-5' : ''}`}>
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <div className="flex items-center gap-x-2">
                    <span>{item.customer_name ?? "Unknown"}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4"
                          fill={i < item.rating ? "currentColor" : "none"}
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-gray-500">
                    {new Date(item.submitted_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{item.comment}</p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
