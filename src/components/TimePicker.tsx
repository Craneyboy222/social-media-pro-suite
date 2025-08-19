import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface TimePickerProps {
  selected: Date | null;
  onChange: (time: Date | null) => void;
  showTimeSelect?: boolean;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ selected, onChange, showTimeSelect = true, className }) => {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      showTimeSelect={showTimeSelect}
      showTimeSelectOnly
      timeIntervals={15}
      timeCaption="Time"
      dateFormat="h:mm aa"
      className={`border p-2 ${className}`}
      aria-label="time picker"
    />
  );
};

export default CustomTimePicker;
