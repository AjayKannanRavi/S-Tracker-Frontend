import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container home">
      <h2 className="home-title">🎓 Welcome to the Syllabus Tracker</h2>
      <p className="home-subtitle">
        Manage faculty, subjects, and syllabus progress — all in one place.
      </p>

      <div className="home-cards">
        <div className="card">
          <div className="icon">👨‍🏫</div>
          <h3>Faculty Management</h3>
          <p>Add and view faculty details with department information.</p>
          <Link to="/faculty" className="card-btn">Go to Faculty</Link>
        </div>

        <div className="card">
          <div className="icon">📚</div>
          <h3>Subject Tracker</h3>
          <p>Assign subjects to faculty and monitor academic workload.</p>
          <Link to="/subject" className="card-btn">Go to Subjects</Link>
        </div>

        <div className="card">
          <div className="icon">📈</div>
          <h3>Progress Monitor</h3>
          <p>Track syllabus completion and expected finishing dates.</p>
          <Link to="/progress" className="card-btn">View Progress</Link>
        </div>
      </div>
    </div>
  );
}
