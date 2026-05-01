import "./ProfileCard.css"

function ProfileCard({ name, role, src, age, bio, isPresent, twitterLink, linkedinLink, githubLink, isReal }) {
  const hasLinks = isReal(twitterLink) || isReal(linkedinLink) || isReal(githubLink);

  return (
    <div className="profile-card">
      <img
        src={src}
        alt={name}
        style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid #e94560', marginBottom: '1rem' }}
      />

      <div style={{ fontSize: '1rem', fontWeight: '700' }}>{name}</div>
      <div style={{ fontSize: '0.75rem', color: '#e94560', margin: '0.2rem 0 0.5rem' }}>{role}</div>
      <div style={{ fontSize: '0.72rem', color: '#aaa', marginBottom: '0.75rem', lineHeight: '1.4' }}>{bio}</div>

      <span style={{
        display: 'inline-block',
        fontSize: '0.65rem',
        padding: '2px 8px',
        borderRadius: '99px',
        marginBottom: '0.75rem',
        background: isPresent ? '#1a3a1a' : '#2a1a1a',
        color: isPresent ? '#4caf50' : '#888'
      }}>
        {isPresent ? '● Online' : '○ Offline'}
      </span>

      {hasLinks ? (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          {isReal(twitterLink) && (
            <a href={twitterLink} target="_blank" rel="noopener noreferrer"
              className="social-link" style={{ background: '#1da1f2', color: '#fff' }}>
              Twitter
            </a>
          )}
          {isReal(linkedinLink) && (
            <a href={linkedinLink} target="_blank" rel="noopener noreferrer"
              className="social-link" style={{ background: '#0077b5', color: '#fff' }}>
              LinkedIn
            </a>
          )}
          {isReal(githubLink) && (
            <a href={githubLink} target="_blank" rel="noopener noreferrer"
              className="social-link" style={{ background: '#333', color: '#fff' }}>
              GitHub
            </a>
          )}
        </div>
      ) : (
        <p style={{ fontSize: '0.68rem', color: '#555', fontStyle: 'italic' }}>No links added</p>
      )}
    </div>
  )
}

export default ProfileCard