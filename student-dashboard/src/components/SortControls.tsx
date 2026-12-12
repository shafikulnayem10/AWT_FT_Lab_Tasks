import PropTypes from "prop-types";

export type SortOption = "default" | "name" | "gpa";

interface Props {
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
}

const options: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "name", label: "Name (A-Z)" },
  { value: "gpa", label: "GPA (High to Low)" },
];

function SortControls({ sortBy, onSortChange }: Props) {
  return (
    <div className="sort-controls">
      <span>Sort by:</span>
      {options.map((option) => (
        <button
          key={option.value}
          className={sortBy === option.value ? "sort-btn active" : "sort-btn"}
          onClick={() => onSortChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(["default", "name", "gpa"]).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;