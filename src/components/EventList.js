import React, { useCallback, useState } from "react";
import EventItem from "./EventItem";

const initialEvents = [
  { id: 1, title: "Music Concert" },
  { id: 2, title: "Tech Workshop" },
  { id: 3, title: "Sports Meetup" },
];

export default function EventList() {
  const [events] = useState(initialEvents);
  const [booked, setBooked] = useState([]);

  console.log("Parent Component Rendered");

  // useCallback to avoid re-creating function every render
  const handleBook = useCallback((id) => {
    console.log("Booking event:", id);
    setBooked((prev) => [...prev, id]);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Booking</h2>

      {events.map((ev) => (
        <EventItem
          key={ev.id}
          event={ev}
          onBook={handleBook}
          isBooked={booked.includes(ev.id)}
        />
      ))}
    </div>
  );
}
