import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import students from "./data/students";
import "./App.css";

function App() {
  const averageGpa =
    students.reduce((sum, student) => sum + student.gpa, 0) / students.length;

  return (
    <main className="container">
      <div className="summary">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
      </div>

      <div className="card-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            courses={student.courses}
          />
        ))}
      </div>
    </main>
  );
}

export default App;