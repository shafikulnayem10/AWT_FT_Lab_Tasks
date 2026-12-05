import StudentCard from "./components/StudentCard";
import students from "./data/students";
import "./App.css";

function App() {
  return (
    <main className="container">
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