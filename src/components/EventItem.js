import React from "react";

// React.memo prevents unnecessary renders
function EventItem({ event, onBook, isBooked }) {
  console.log("Rendered EventItem:", event.id);

  return (
    <div style={{ 
      border: "1px solid gray", 
      padding: "10px", 
      marginBottom: "10px",
      borderRadius: "8px"
    }}>
      <h3>{event.title}</h3>

      <button onClick={() => onBook(event.id)}>
        {isBooked ? "Booked ✔" : "Book Event"}
      </button>
    </div>
  );
}

export default React.memo(EventItem);
