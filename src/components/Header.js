import React from "react";

const Header = () => {
  const navItems = ["Dashboard", "History", "Calendar", "Appointments", "Statistics"];
  
  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      padding: '15px 40px', background: 'white', marginBottom: '20px',
      borderBottom: '2px solid #000' 
    }}>
      <h2 style={{ color: 'var(--primary-blue)', margin: 0 }}>Healthcare.</h2>
      <div style={{ display: 'flex', gap: '30px' }}>
        {navItems.map(item => (
          <span key={item} style={{ fontWeight: '600', color: '#A3AED0', cursor: 'pointer' }}>
            {item}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <input type="text" placeholder="Search..." style={{ padding: '8px', borderRadius: '10px', border: '1px solid #eee' }} />
        <img src="https://i.pravatar.cc/40" alt="profile" style={{ borderRadius: '50%' }} />
      </div>
    </nav>
  );
};
export default Header;