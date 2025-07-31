import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type CalendarSingleProps = {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
  minDate?: Date;
  className?: string;
};

export const CalendarSingle: React.FC<CalendarSingleProps> = ({
  selectedDate,
  onChange,
  minDate = new Date(),
  className,
}) => {
  return (
    <DatePicker
      selected={selectedDate}
      onChange={onChange}
      minDate={minDate}
      inline
      calendarClassName={className}
    />
  );
};
