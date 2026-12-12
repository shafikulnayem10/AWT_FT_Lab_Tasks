import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import LoadingSpinner from "./components/LoadingSpinner";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import type { SortOption } from "./components/SortControls";
import studentData from "./data/students";
import type { Student } from "./types/student";
import "./App.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Students", href: "#students" },
  { label: "Courses", href: "#courses" },
  { label: "About", href: "#about" },
];

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("default");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  function toggleFavorite(id: string) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  const text = query.trim().toLowerCase();
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(text) ||
      s.major.toLowerCase().includes(text)
  );

  const sortedStudents = [...filteredStudents];
  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "gpa") {
    sortedStudents.sort((a, b) => b.gpa - a.gpa);
  }

  useEffect(() => {
    if (loading) {
      document.title = "Dashboard — Loading...";
    } else {
      const count = filteredStudents.length;
      document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`;
    }
  }, [loading, filteredStudents.length]);

  let averageGpa = 0;
  if (filteredStudents.length > 0) {
    const total = filteredStudents.reduce((sum, s) => sum + s.gpa, 0);
    averageGpa = total / filteredStudents.length;
  }

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        navItems={navItems}
        favoriteCount={favoriteIds.length}
      />

      <main className="container">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <SearchBar query={query} onQueryChange={setQuery} />
            <SortControls sortBy={sortBy} onSortChange={setSortBy} />

            <div className="summary">
              <StatBadge
                label="Total Students"
                value={filteredStudents.length}
              />
              <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
            </div>

            {sortedStudents.length === 0 ? (
              <p className="empty-message">No students found.</p>
            ) : (
              <div className="card-grid">
                {sortedStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    id={student.id}
                    name={student.name}
                    avatar={student.avatar}
                    gpa={student.gpa}
                    major={student.major}
                    courses={student.courses}
                    initialFavorite={favoriteIds.includes(student.id)}
                    onToggleFavorite={toggleFavorite}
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