import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function SearchBar() {
  const { query, setQuery } = useContext(StudentContext);

  return (
    <input
      type="text"
      className="search-bar"
      value={query}
      placeholder="Search by name or major..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;