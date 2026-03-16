import React from "react";

const CalendarView = () => {
  const dates = [25, 26, 27, 28, 29, 30, 31];
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <h4 style={{ margin: 0 }}>October 2021</h4>
        <span>◀ ▶</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
        {['M','T','W','T','F','S','S'].map(d => <small key={d} style={{ color: 'var(--text-grey)' }}>{d}</small>)}
        {dates.map(d => (
          <div key={d} style={{ padding: '8px', borderRadius: '10px', background: d === 26 ? 'var(--primary)' : 'transparent', color: d === 26 ? 'white' : 'inherit' }}>{d}</div>
        ))}
      </div>
    </div>
  );
};
export default CalendarView;