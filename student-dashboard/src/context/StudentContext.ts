import { createContext } from "react";
import type { Student } from "../types/student";

export type SortOption = "default" | "name" | "gpa";

export interface StudentContextType {
  loading: boolean;
  students: Student[];
  visibleStudents: Student[];
  addStudent: (student: Student) => void;
  removeStudent: (id: string) => void;
  query: string;
  setQuery: (value: string) => void;
  sortBy: SortOption;
  setSortBy: (option: SortOption) => void;
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

export const StudentContext = createContext<StudentContextType>({
  loading: true,
  students: [],
  visibleStudents: [],
  addStudent: () => {},
  removeStudent: () => {},
  query: "",
  setQuery: () => {},
  sortBy: "default",
  setSortBy: () => {},
  favoriteIds: [],
  toggleFavorite: () => {},
});