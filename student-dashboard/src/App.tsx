import { useContext, useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import LoadingSpinner from "./components/LoadingSpinner";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import { StudentContext } from "./context/StudentContext";
import "./App.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Students", href: "#students" },
  { label: "Courses", href: "#courses" },
  { label: "About", href: "#about" },
];

function App() {
  const { loading, visibleStudents } = useContext(StudentContext);

  useEffect(() => {
    if (loading) {
      document.title = "Dashboard — Loading...";
    } else {
      const count = visibleStudents.length;
      document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`;
    }
  }, [loading, visibleStudents.length]);

  let averageGpa = 0;
  if (visibleStudents.length > 0) {
    const total = visibleStudents.reduce((sum, s) => sum + s.gpa, 0);
    averageGpa = total / visibleStudents.length;
  }

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        navItems={navItems}
      />

      <main className="container">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <AddStudentForm />
            <SearchBar />
            <SortControls />

            <div className="summary">
              <StatBadge label="Total Students" value={visibleStudents.length} />
              <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
            </div>

            {visibleStudents.length === 0 ? (
              <p className="empty-message">No students found.</p>
            ) : (
              <div className="card-grid">
                {visibleStudents.map((student) => (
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
            )}
          </>
        )}
      </main>
    </>
  );
}

export default App;