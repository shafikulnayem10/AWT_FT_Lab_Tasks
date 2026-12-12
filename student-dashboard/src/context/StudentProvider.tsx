import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "./StudentContext";
import type { SortOption } from "./StudentContext";
import studentData from "../data/students";
import type { Student } from "../types/student";

const STORAGE_KEY = "students";

interface Props {
  children: ReactNode;
}

function StudentProvider({ children }: Props) {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        try {
          setStudents(JSON.parse(saved));
        } catch {
          setStudents(studentData);
        }
      } else {
        setStudents(studentData);
      }

      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, loading]);

  function addStudent(student: Student) {
    setStudents([...students, student]);
  }

  function removeStudent(id: string) {
    setStudents(students.filter((s) => s.id !== id));
    setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
  }

  function toggleFavorite(id: string) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  const text = query.trim().toLowerCase();
  const visibleStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(text) ||
      s.major.toLowerCase().includes(text)
  );

  if (sortBy === "name") {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "gpa") {
    visibleStudents.sort((a, b) => b.gpa - a.gpa);
  }

  return (
    <StudentContext.Provider
      value={{
        loading,
        students,
        visibleStudents,
        addStudent,
        removeStudent,
        query,
        setQuery,
        sortBy,
        setSortBy,
        favoriteIds,
        toggleFavorite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default StudentProvider;