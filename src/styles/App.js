import React from "react";
import Header from "./components/Header";
import AnatomySection from "./components/AnatomySection";
import ActivityFeed from "./components/ActivityFeed";
import CalendarView from "./components/CalendarView";

const App = () => {
  const stats = [
    { label: "Total Patients", val: "1240", icon: "👥" },
    { label: "Doctors", val: "85", icon: "👨‍⚕️" },
    { label: "Appointments", val: "230", icon: "📅" },
    { label: "Emergency", val: "12", icon: "🚨" }
  ];

  return (
    <div>
      <Header />
      <main style={{ padding: '0 40px' }}>
        
        <div style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '20px', marginBottom: '30px', paddingBottom: '30px',
          borderBottom: '2px solid var(--accent-red)' 
        }}>
          {stats.map((s, i) => (    
            <div key={i} className="glass-card">
              <small style={{ color: '#A3AED0' }}>{s.icon} {s.label}</small>
              <h2 style={{ margin: '5px 0' }}>{s.val}</h2>
            </div>
          ))}
        </div>

       
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
          
          <div className="section-border-right" style={{ paddingRight: '40px' }}>
            <AnatomySection />
            <div style={{ marginTop: '30px' }}>
              <ActivityFeed />
            </div>
          </div>

         
          <div>
            <CalendarView />
            <div className="glass-card" style={{ marginTop: '30px' }}>
              <h3>Upcoming Schedule</h3>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px 0' }}>Consultation</td>
                  <td style={{ textAlign: 'right', color: 'var(--primary-blue)' }}>10:00 AM</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px 0' }}>Surgery</td>
                  <td style={{ textAlign: 'right', color: 'var(--primary-blue)' }}>12:00 PM</td>
                </tr>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;