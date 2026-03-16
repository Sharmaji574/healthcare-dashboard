import React from 'react';
import './styles/App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

import AnatomySection from './components/AnatomySection';
import HealthStatusCards from './components/HealthStatusCards';
import CalendarView from './components/CalendarView';
import UpcomingSchedule from './components/UpcomingSchedule';
import ActivityFeed from './components/ActivityFeed';
import SimpleAppointmentCard from './components/SimpleAppointmentCard';

function App() {
  return (
    <div>
      <Header />
      <div className="layout">
        <Sidebar />
        <div className="main">
          <AnatomySection />
          <HealthStatusCards />
          <CalendarView />
          <UpcomingSchedule />
          <ActivityFeed />
          <SimpleAppointmentCard />
        </div>
      </div>
    </div>
  );
}

export default App;
