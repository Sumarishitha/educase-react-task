import React from 'react';

function Settings() {
  return (
    <div>
      <h2 style={{ fontSize: 22, marginBottom: 20 }}>Settings ⚙️</h2>

      <div style={styles.item}><span>🔔 Notifications</span><span style={styles.arrow}>›</span></div>
      <div style={styles.item}><span>🔒 Privacy</span><span style={styles.arrow}>›</span></div>
      <div style={styles.item}><span>🎨 Theme</span><span style={styles.arrow}>›</span></div>
      <div style={styles.item}><span>🌐 Language</span><span style={styles.arrow}>›</span></div>
      <div style={styles.item}><span>❓ Help & Support</span><span style={styles.arrow}>›</span></div>
      <div style={styles.item}><span>📄 About</span><span style={{ fontSize: 13, color: '#999' }}>v1.0.0</span></div>

      <button style={styles.logout}>Logout</button>
    </div>
  );
}

const styles = {
  item: { display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #eee', fontSize: 15, color: '#333', cursor: 'pointer' },
  arrow: { fontSize: 20, color: '#ccc' },
  logout: { width: '100%', padding: 14, marginTop: 30, background: '#ff3b30', color: 'white', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
};

export default Settings;