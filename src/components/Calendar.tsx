import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import PropTypes from 'prop-types';

const localizer = momentLocalizer(moment);

interface CalendarProps {
  events: any[];
  className?: string;
}

const CustomCalendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <div className={`calendar-container ${className}`} aria-label="Event Calendar">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
      />
    </div>
  );
};

CustomCalendar.propTypes = {
  events: PropTypes.array.isRequired,
  className: PropTypes.string,
};

export default CustomCalendar;
