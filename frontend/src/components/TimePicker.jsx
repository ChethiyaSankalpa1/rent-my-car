import React, { useState } from 'react';
import { FiClock, FiChevronDown } from 'react-icons/fi';

const TimePicker = ({ value, onChange, placeholder = "Select time" }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Generate time options every 15 minutes for better UX (you can change to 1 minute if needed)
  const timeOptions = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      const displayTime = new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
      timeOptions.push({
        value: timeString,
        display: displayTime
      });
    }
  }

  const handleSelect = (timeValue) => {
    onChange(timeValue);
    setIsOpen(false);
  };

  const formatTime = (timeValue) => {
    if (!timeValue) return placeholder;
    const [hours, minutes] = timeValue.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-left flex items-center justify-between"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-500'}>
          {formatTime(value)}
        </span>
        <FiChevronDown className="text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {timeOptions.map((time) => (
            <button
              key={time.value}
              type="button"
              onClick={() => handleSelect(time.value)}
              className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
            >
              {time.display}
            </button>
          ))}
        </div>
      )}

      {/* Hidden input for form submission */}
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="hidden"
        step="60"
      />
    </div>
  );
};

export default TimePicker;
