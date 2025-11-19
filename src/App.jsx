import { useMemo } from "react";
import StudentCard from "./components/StudentCard";
import { activeStudents, alumniStudents } from "./data/studentData";
import "./App.css";

function App() {
  // Combine all students
  const allStudents = [...activeStudents, ...alumniStudents];

  // Calculate statistics
  const stats = useMemo(() => {
    const totalStudents = allStudents.length;
    const activeCount = activeStudents.length;
    const alumniCount = alumniStudents.length;

    // Find most common skill
    const skillCounts = {};
    allStudents.forEach((student) => {
      student.skills.forEach((skill) => {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1;
      });
    });

    const mostCommonSkill = Object.keys(skillCounts).reduce((a, b) =>
      skillCounts[a] > skillCounts[b] ? a : b
    );

    return {
      totalStudents,
      activeCount,
      alumniCount,
      mostCommonSkill,
    };
  }, []);

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="header">
        <h1 className="header-title">Student Directory 2025</h1>
        <p className="header-subtitle">Full Stack Development Batch</p>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Directory Statistics Section */}
        <section className="statistics-section">
          <h2>Directory Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Total Students</p>
              <p className="stat-value">{stats.totalStudents}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Active Students</p>
              <p className="stat-value">{stats.activeCount}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Alumni</p>
              <p className="stat-value">{stats.alumniCount}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Most Common Skill</p>
              <p className="stat-value">{stats.mostCommonSkill}</p>
            </div>
          </div>
        </section>

        {/* Active Students Section */}
        <section className="students-section">
          <h2 className="section-title">Active Students</h2>
          <div className="students-grid">
            {activeStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                rollNumber={student.rollNumber}
                course={student.course}
                email={student.email}
                skills={student.skills}
                isActive={student.isActive}
              />
            ))}
          </div>
        </section>

        {/* Alumni Section */}
        <section className="students-section">
          <h2 className="section-title">Alumni</h2>
          <div className="students-grid">
            {alumniStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                rollNumber={student.rollNumber}
                course={student.course}
                email={student.email}
                skills={student.skills}
                isActive={student.isActive}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <p className="institution-name">
          Full Stack Development Batch - Student Portal
        </p>
        <p className="contact-email">Contact: studentportal@institution.com</p>
        <p className="copyright"> 2025 Student Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
