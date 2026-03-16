import React from "react";

const AnatomySection = () => {
  const vitals = [
    { label: "Lungs", val: 85, color: "#05cd99" }, 
    { label: "Teeth", val: 95, color: "#4318ff" }, 
    { label: "Bone", val: 60, color: "#ffb547" }  
  ];

  return (
    <div style={{ 
      background: '#fff', 
      borderRadius: '20px', 
      padding: '20px', 
      display: 'flex', 
      flexDirection: 'row',
      gap: '20px', 
      alignItems: 'flex-start',
      boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.12)',
      width: '100%', 
    }}>
      
      <div style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
        <img 
          src="/body.png"  
          alt="Anatomy" 
          style={{ height: '320px', width: 'auto', objectFit: 'contain' }} 
          onError={(e) => {
            
            e.target.src = "https://img.freepik.com/free-vector/anatomical-structure-human-body_1308-109679.jpg?w=740";
          }}
        />
        
        
        <div style={{
          position: 'absolute', top: '25%', right: '10%',
          background: '#4318ff', color: 'white', padding: '5px 12px',
          borderRadius: '10px', fontSize: '11px', fontWeight: 'bold',
          boxShadow: '0 4px 10px rgba(67, 24, 255, 0.3)'
        }}>
          ❤️ Healthy Heart
        </div>
      </div>
      
      {/* RIGHT SIDE: Progress Bars */}
      <div style={{ flex: 1.5 }}>
        <h4 style={{ marginBottom: '20px', color: '#1b2559', fontSize: '18px' }}>Vitals Overview</h4>
        {vitals.map((v, i) => (
          <div key={i} style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
              <span style={{ fontWeight: '600', color: '#707eae' }}>{v.label}</span>
              <span style={{ color: '#1b2559', fontWeight: 'bold' }}>{v.val}%</span>
            </div>
            <div style={{ height: '8px', width: '100%', background: '#eff4fb', borderRadius: '10px' }}>
              <div style={{ 
                height: '100%', 
                width: `${v.val}%`, 
                background: v.color, 
                borderRadius: '10px', 
                transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)' 
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnatomySection;