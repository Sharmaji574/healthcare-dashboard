import React from "react";
import AnatomySection from "./AnatomySection";
import ActivityFeed from "./ActivityFeed";
import CalendarView from "./CalendarView";
import UpcomingSchedule from "./UpcomingSchedule";
import DashboardOverview from "./DashboardOverview";

const DashboardMainContent = () => {
  return (
    <div style={{ padding: "10px" }}>
     
      <DashboardOverview />
      
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1.2fr 0.8fr', 
        gap: '25px', 
        marginBottom: '25px' 
      }}>
        <AnatomySection />
        <CalendarView /> 
      </div>

      
      <div style={{ display: 'grid', gridTemplateColumns: "1.2fr 0.8fr", gap: '25px' }}>
        <ActivityFeed />
        
       
        <UpcomingSchedule /> 
      </div>
    </div>
  );
};

export default DashboardMainContent;