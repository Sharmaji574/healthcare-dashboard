import React from "react";

const SimpleAppointmentCard = ({ title, time, doctor, color }) => {
  return (
    <div className="card" style={{ background: color, color: 'white', marginBottom: '15px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
         <span style={{ fontSize: '14px', opacity: 0.8 }}>{title}</span>
         <span>🦷</span>
      </div>
      <h3 style={{ margin: '10px 0' }}>{time}</h3>
      <p style={{ margin: 0, fontSize: '14px' }}>{doctor}</p>
    </div>
  );
};
export default SimpleAppointmentCard;