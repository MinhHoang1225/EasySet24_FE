type CalendarProps = {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (dateRange: [Date | null, Date | null]) => void;
  minDate?: Date;
};