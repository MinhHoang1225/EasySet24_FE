import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type CalendarProps = {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (range: [Date | null, Date | null]) => void;
  minDate?: Date;
};

export const Calendar: React.FC<CalendarProps> = ({
  startDate,
  endDate,
  onChange,
  minDate = new Date(),
}) => {
  return (
    <div className="bg-white border rounded shadow z-50">
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={(update) => onChange(update as [Date | null, Date | null])}
        minDate={minDate}
        inline
      />
    </div>
  );
};
