import React from "react";
import { navigationLinks } from "../data/navigationLinks";

const Sidebar = () => {
  return (
    <aside style={{ width: '260px', background: 'white', padding: '40px 20px' }}>
      <h2 style={{ color: 'var(--primary)', marginBottom: '40px', fontSize: '24px' }}>Healthcare.</h2>
      {navigationLinks.map((link, idx) => (
        <div key={idx} style={{
          display: 'flex', alignItems: 'center', gap: '15px', padding: '15px',
          borderRadius: '15px', cursor: 'pointer', marginBottom: '8px',
          background: link.active ? 'var(--bg-body)' : 'transparent',
          color: link.active ? 'var(--primary)' : 'var(--text-grey)',
          fontWeight: '600'
        }}>
          <span>{link.icon}</span> {link.name}
        </div>
      ))}
    </aside>
  );
};
export default Sidebar;