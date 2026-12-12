import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import type { SortOption } from "../context/StudentContext";

const options: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "name", label: "Name (A-Z)" },
  { value: "gpa", label: "GPA (High to Low)" },
];

function SortControls() {
  const { sortBy, setSortBy } = useContext(StudentContext);

  return (
    <div className="sort-controls">
      <span>Sort by:</span>
      {options.map((option) => (
        <button
          key={option.value}
          className={sortBy === option.value ? "sort-btn active" : "sort-btn"}
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;