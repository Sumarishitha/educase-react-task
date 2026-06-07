import React from 'react';

function Home() {
  return (
    <div>
      <div style={styles.banner}>
        <h1 style={styles.heading}>Hello there! 👋</h1>
        <p style={styles.sub}>Welcome to your dashboard</p>
      </div>

      <div style={styles.row}>
        <div style={styles.box}><span style={styles.num}>12</span><span style={styles.lbl}>Done</span></div>
        <div style={styles.box}><span style={styles.num}>3</span><span style={styles.lbl}>Pending</span></div>
        <div style={styles.box}><span style={styles.num}>5</span><span style={styles.lbl}>Messages</span></div>
      </div>

      <div style={styles.card}>
        <h3>📌 Recent</h3>
        <p>• React basics completed</p>
        <p>• Profile updated</p>
        <p>• New task received</p>
      </div>

      <div style={styles.card}>
        <h3>💡 Tip</h3>
        <p>Practice 30 minutes daily. Small steps, big results.</p>
      </div>
    </div>
  );
}

const styles = {
  banner: { background: 'linear-gradient(135deg, #007aff, #00c6ff)', padding: 24, borderRadius: 16, color: 'white', marginBottom: 16 },
  heading: { fontSize: 22, marginBottom: 4 },
  sub: { fontSize: 14, opacity: 0.9 },
  row: { display: 'flex', gap: 10, marginBottom: 16 },
  box: { flex: 1, background: '#fff', padding: 16, borderRadius: 12, textAlign: 'center', border: '1px solid #eee' },
  num: { display: 'block', fontSize: 24, fontWeight: 'bold', color: '#007aff' },
  lbl: { fontSize: 11, color: '#888' },
  card: { background: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, border: '1px solid #eee', fontSize: 14, color: '#444', lineHeight: 1.6 },
};

export default Home;