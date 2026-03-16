import React from "react";

const UpcomingSchedule = () => {
  const scheduleData = [
    { time: "10:00 AM", task: "Patient Consultation", type: "Checkup", status: "Confirmed" },
    { time: "12:00 PM", task: "Surgery: Knee Replacement", type: "Operation", status: "Pending" },
    { time: "02:00 PM", task: "Doctor Meeting", type: "Internal", status: "Confirmed" },
    { time: "04:30 PM", task: "Lab Results Review", type: "Analysis", status: "Confirmed" }
  ];

  return (
    <div className="card" style={{ height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#1B2559', fontSize: '18px' }}>Upcoming Schedule</h3>
        <button style={{ background: 'none', border: 'none', color: '#4318FF', fontWeight: 'bold', cursor: 'pointer' }}>View All</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {scheduleData.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 15px',
            background: '#F4F7FE',
            borderRadius: '15px',
            transition: 'transform 0.2s ease'
          }}>
            {/* Time Slot */}
            <div style={{ minWidth: '80px', fontWeight: 'bold', color: '#4318FF', fontSize: '14px' }}>
              {item.time}
            </div>

            {/* Vertical Line Separator */}
            <div style={{ width: '2px', height: '20px', background: '#D1D9E2', margin: '0 15px' }}></div>

            {/* Task Info */}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1B2559', fontSize: '14px' }}>{item.task}</div>
              <div style={{ fontSize: '12px', color: '#A3AED0' }}>{item.type}</div>
            </div>

            {/* Status Badge */}
            <div style={{
              fontSize: '10px',
              padding: '4px 10px',
              borderRadius: '20px',
              background: item.status === "Confirmed" ? '#05CD99' : '#FFB547',
              color: '#FFF',
              fontWeight: 'bold'
            }}>
              {item.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingSchedule;