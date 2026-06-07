import React from 'react';

function Profile() {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={styles.avatar}>👨‍💻</div>
      <h2 style={styles.name}>Student Name</h2>
      <p style={styles.role}>Frontend Developer (Fresher)</p>

      <div style={styles.card}>
        <p><strong>📍 Location:</strong> India</p>
        <p><strong>📧 Email:</strong> student@example.com</p>
        <p><strong>🎓 Education:</strong> B.Tech / B.E.</p>
        <p><strong>🛠 Skills:</strong> HTML, CSS, JavaScript</p>
        <p><strong>📚 Learning:</strong> React.js</p>
      </div>

      <div style={styles.card}>
        <h3 style={{ marginBottom: 8 }}>About Me</h3>
        <p style={{ fontSize: 13, color: '#555' }}>
          I am a passionate learner exploring frontend development.
          I enjoy building projects and learning new things.
          Looking for an opportunity to grow.
        </p>
      </div>
    </div>
  );
}

const styles = {
  avatar: { fontSize: 70, marginBottom: 12 },
  name: { fontSize: 22, marginBottom: 4 },
  role: { fontSize: 14, color: '#007aff', marginBottom: 20 },
  card: { background: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, textAlign: 'left', border: '1px solid #eee', fontSize: 14, color: '#444', lineHeight: 2 },
};

export default Profile;