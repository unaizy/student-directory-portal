import './StudentCard.css';

const StudentCard = ({ name, rollNumber, course, email, skills, isActive }) => {
  return (
    <div className="student-card">
      <div className="card-header">
        <div>
          <h3 className="student-name">{name}</h3>
          <p className="roll-number">Roll #: {rollNumber}</p>
        </div>
        <div className={`status-badge ${isActive ? 'active' : 'inactive'}`}>
          {isActive ? 'Active' : 'Inactive'}
        </div>
      </div>

      <div className="card-body">
        <div className="info-section">
          <p><strong>Course:</strong> {course}</p>
          <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>
        </div>

        <div className="skills-section">
          <p className="skills-label"><strong>Skills:</strong></p>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <span key={index} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
