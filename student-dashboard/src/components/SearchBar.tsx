import PropTypes from "prop-types";

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  placeholder?: string;
}

function SearchBar({
  query,
  onQueryChange,
  placeholder = "Search by name or major...",
}: SearchBarProps) {
  return (
    <input
      type="text"
      className="search-bar"
      value={query}
      placeholder={placeholder}
      onChange={(e) => onQueryChange(e.target.value)}
    />
  );
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default SearchBar;