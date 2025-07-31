import React, { useState, useEffect, use } from 'react';
import { format } from 'date-fns';
import dayjs from 'dayjs';
import { Button } from '../../components/ui/button';
import { Star } from 'lucide-react';
import { DashboardStatus, DashboardDeal, DashboardFeedback, DashboardChart } from '@/types/admin';
import {
  getDashboardStatus,
  getDashboardDeals,
  getDashboardFeedback,
  getDashboardTop5mostBookedRooms,
  getDashboardHotelFeedback,
} from '@/services/admin';
import { OverviewType, OverviewTitle, RoomType } from '@/constants/enums';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const currentYear = dayjs().year();
const currentMonth = dayjs().month() + 1;

const months = [
  { label: 'January', value: '1' },
  { label: 'February', value: '2' },
  { label: 'March', value: '3' },
  { label: 'April', value: '4' },
  { label: 'May', value: '5' },
  { label: 'June', value: '6' },
  { label: 'July', value: '7' },
  { label: 'August', value: '8' },
  { label: 'September', value: '9' },
  { label: 'October', value: '10' },
  { label: 'November', value: '11' },
  { label: 'December', value: '12' },
];
const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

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
  const [month, setMonth] = useState(String(currentMonth));
  const [year, setYear] = useState(String(currentYear));
  const [noData, setNoData] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statusData, dealsData, feedbackData, chartRawData, hotelFeedbackData] =
          await Promise.all([
            getDashboardStatus(),
            getDashboardDeals(),
            getDashboardFeedback(),
            getDashboardTop5mostBookedRooms(month, Number(year)),
            getDashboardHotelFeedback(),
          ]);

        const formattedChartData = chartRawData.map((item) => ({
          name: item.room_name,
          value: Number(item.total_bookings),
        }));

        setStatus(statusData);
        setDeals(dealsData);
        setFeedback(feedbackData);
        setChart(formattedChartData);
        setHotelFeedback(hotelFeedbackData);
        setNoData(formattedChartData.length === 0);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchDashboardData();
  }, [month, year]); // Gọi lại khi chọn tháng/năm mới

  const overviewData = status
    ? [
        {
          title: OverviewTitle.TODAY,
          label: OverviewType.CHECK_IN,
          value: status.check_in_today ?? 0,
        },
        {
          title: OverviewTitle.TODAY,
          label: OverviewType.CHECK_OUT,
          value: status.check_out_today ?? 0,
        },
        {
          title: OverviewTitle.TOTAL,
          label: OverviewType.AVAILABLE_ROOM,
          value: status.available_room_count ?? 0,
        },
        {
          title: OverviewTitle.TOTAL,
          label: OverviewType.OCCUPIED_ROOM,
          value: status.occupied_room_count ?? 0,
        },
      ]
    : [];

  const roomBoxData = deals?.map((item) => ({
    deals: `${item.total_deals} deal${item.total_deals > 1 ? 's' : ''}`,
    type: item.room_type_name as RoomType,
    current: Number(item.used_rooms),
    total: Number(item.total_rooms),
    price: Number(item.price),
  }));

  const data = chart?.map((item) => ({
    name: item?.room_name,
    value: item?.total_bookings,
  }));
  return (
    <div>
      <div className="flex items-center justify-between w-full px-6 pb-3 bg-white">
        <div className="flex-1"></div>
        <div className="flex-1 text-sm text-center text-adminLayout-grey-600">{formattedDate}</div>
        <div className="flex justify-end flex-1">
          <Button className="text-sm text-white create-button bg-adminLayout-primary-500">
            Create Booking
          </Button>
        </div>
      </div>
      <div className="bg-adminLayout-dashboard-50">
        <div className="p-6 m-5 space-y-5 bg-white rounded-lg">
          <h1 className="text-xl text-adminLayout-dashboard-100">Overview</h1>
          <div className="flex justify-between">
            {overviewData?.map((item, index) => (
              <div key={index}>
                <div className="text-adminLayout-dashboard-400">{item.title}</div>
                <div className="flex items-center gap-2">
                  <div className="text-adminLayout-dashboard-600">{item.label}</div>
                  <h1 className="pb-1 text-2xl font-semibold text-adminLayout-primary-600">
                    {item.value}
                  </h1>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 m-5 space-y-5 bg-white rounded-lg">
          <h1 className="text-xl text-adminLayout-dashboard-100">Rooms</h1>
          <div className="flex justify-between">
            {roomBoxData?.map((room, index) => (
              <div key={index}>
                <div className="rounded-lg border p-4 w-[320px]">
                  <div className="w-12 text-xs text-center rounded bg-adminLayout-dashboard-300 text-adminLayout-dashboard-200">
                    {room.deals}
                  </div>
                  <div className="text-base text-adminLayout-dashboard-600">{room.type}</div>
                  <div>
                    <span className="text-2xl font-semibold">{room.current}</span>/{room.total}
                  </div>
                  <div>
                    <span className="text-2xl font-semibold text-adminLayout-primary-600">
                      ${room.price}
                    </span>{' '}
                    / day
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4 m-5">
          <div className="col-span-3">
            <div className="bg-white p-6 rounded-lg h-[565px]">
              <div className="flex justify-between">
                <h2 className="mb-4 text-xl text-adminLayout-dashboard-100">
                  Top 5 Most Booked Rooms
                </h2>
                <div className="flex gap-4 items-center">
                  <Select value={month} onValueChange={setMonth}>
                    <SelectTrigger className="w-28 border-2 border-adminLayout-grey-300">
                      <SelectValue placeholder="Chọn tháng" />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((m) => (
                        <SelectItem key={m.value} value={m.value.toString()}>
                          {m.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger className="w-28 border-2 border-adminLayout-grey-300">
                      <SelectValue placeholder="Chọn năm" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y.toString()} disabled={y > currentYear}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {noData && (
                <div className="text-center text-gray-500 m-2 ">
                  No data for month {month}/{year}
                </div>
              )}
              <ResponsiveContainer width="100%" height="75%">
                <BarChart data={chart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis
                    tickFormatter={(value) => `${value}`}
                    domain={[0, (dataMax) => Math.ceil(dataMax / 5) * 20]}
                    allowDecimals={false}
                    tickCount={5}
                  />
                  <Tooltip formatter={(value: number) => `${value}`} />
                  <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <p className="flex items-center justify-center pt-5 italic text-gray-500">
                The chart shows the top 5 most booked rooms.
              </p>
            </div>
          </div>
          <div className="col-span-2">
            <div className="bg-white p-6 rounded-lg col-span-1 h-[325px] space-y-2 overflow-y-auto scrollbar-thin">
              <div className="pb-4 text-xl text-adminLayout-dashboard-100">Rooms feedback</div>
              {feedback?.map((item, index) => (
                <div key={index} className={`border-b ${index > 0 ? 'py-5' : ''}`}>
                  <div className="flex justify-between text-sm font-medium text-gray-800">
                    <span>{item.customer_name}</span>
                    <span className="text-gray-500">{item.room_name}</span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{item.comment}</p>
                </div>
              ))}
            </div>
            <div className="bg-white p-6 rounded-lg col-span-1 h-[225px] space-y-2 mt-4 overflow-y-auto scrollbar-thin">
              <div className="pb-4 text-xl text-adminLayout-dashboard-100">Hotel feedback</div>
              {hotelFeedback?.map((item, index) => (
                <div key={index} className={`border-b ${index > 0 ? 'py-5' : ''}`}>
                  <div className="flex justify-between text-sm font-medium text-gray-800">
                    <div className="flex items-center gap-x-2">
                      <span>{item.customer_name ?? 'Unknown'}</span>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4"
                            fill={i < item.rating ? 'currentColor' : 'none'}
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
                  <p className="mt-1 text-sm text-gray-500">{item.comment}</p>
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
