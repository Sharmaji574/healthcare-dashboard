import React from "react";

const HealthStatusCards = () => {

  const stats = [
    { title: "Total Patients", value: 1240 },
    { title: "Doctors Available", value: 85 },
    { title: "Appointments Today", value: 230 },
    { title: "Emergency Cases", value: 12 },
  ];

  return (
    <div>

      <h2>Health Overview</h2>

      <div style={{display:"flex", gap:"20px"}}>

        {stats.map((stat,index)=>(
          <div key={index} style={{
            background:"#f5f7fb",
            padding:"20px",
            borderRadius:"10px",
            width:"200px"
          }}>
            <h3>{stat.title}</h3>
            <p>{stat.value}</p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default HealthStatusCards;