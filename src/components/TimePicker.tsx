import React from 'react';
import TimePicker from 'react-time-picker';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className = '' }) => {
  return (
    <TimePicker
      onChange={onChange}
      value={value}
      className={`border border-gray-300 p-2 ${className}`}
      aria-label="Time picker"
    />
  );
};

export default CustomTimePicker;