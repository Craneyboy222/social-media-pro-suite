import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

interface CalendarProps {
  events: { title: string; date: string; }[];
  onDateClick?: (arg: any) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, onDateClick, className }) => {
  return (
    <div className={className} aria-label="calendar">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        dateClick={onDateClick}
      />
    </div>
  );
};

Calendar.defaultProps = {
  events: []
};

export default Calendar;
