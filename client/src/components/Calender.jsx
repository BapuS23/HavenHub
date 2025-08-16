// src/components/Calendar.js

import React from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css'; // ✅ required for styling

const localizer = momentLocalizer(moment); // ✅ required to avoid 'localize' error

// Sample events (replace or pass as props if needed)
const events = [
  {
    title: 'Sample Event',
    start: new Date(),
    end: new Date(),
  },
];

const Calendar = () => {
  return (
    <div style={{ height: '500px', margin: '20px' }}>
      <BigCalendar
        localizer={localizer} // ✅ must be passed
        events={events}
        startAccessor="start"
        endAccessor="end"
        defaultView="month"
      />
    </div>
  );
};

export default Calendar;
// Calendar as BigCalendar, momentLocalizer, import React from 'react';
