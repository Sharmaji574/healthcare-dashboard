import React from "react";

const ActivityFeed = () => {
  const bars = [40, 80, 50, 90, 70, 40, 60];
  
  return (
    <div style={{ background: '#fff', padding: '25px', borderRadius: '20px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.12)', height: '300px' }}>
      <h4 style={{ margin: '0 0 20px 0', color: '#1b2559' }}>Activity</h4>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '15px', height: '180px' }}>
        {bars.map((h, i) => (
          <div key={i} 
            className="chart-bar"
            style={{ 
              flex: 1, 
              height: `${h}%`, 
              borderRadius: '10px 10px 5px 5px',
              background: 'linear-gradient(180deg, #4318ff 0%, #b29eff 100%)',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }} 
          />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', color: '#a3aed0', fontSize: '12px' }}>
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </div>
  );
};

export default ActivityFeed;